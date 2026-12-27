# Inverse Functions and Parametric Curves

## Introduction

In definite integration, finding the area under a curve $y = f(x)$ is straightforward when $f(x)$ has an easy antiderivative and is written explicitly in terms of $x$. However, JEE problems frequently present two situations where a direct $\int y\,dx$ integral is either impossible or needlessly messy:

1. **Inverse Functions:** You are asked to integrate $g(x) = f^{-1}(x)$, even though you cannot algebraically solve $y = f(x)$ for $x$ (for example, $f(x) = 6x^5 + 4x^3 + 2x$).
2. **Parametric Curves:** Both $x$ and $y$ are defined in terms of a third variable $t$ (such as $x = 2\cos t, y = 3\sin t$), rather than a single equation $y = f(x)$.

Think of these two techniques as **changing your point of view**. For inverse functions, instead of computing the area under $g(x)$ directly, you view it as the leftover piece inside a rectangle after subtracting the area under $f(x)$. For parametric curves, you either express the area integral directly in terms of $t$ or eliminate $t$ to reveal a familiar Cartesian shape like an ellipse or a parabola.

**Prerequisites:**
- Basic definite integration and area under a curve $A = \int_a^b y\,dx$
- Concept of inverse functions and reflection symmetry about the line $y = x$
- Standard conic equations (ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ and parabola $y^2 = 4ax$)

---

## Area Bounded by Inverse Functions

![Graphs of a function and its inverse reflected across the line y = x](assets/inverse-reflection-graph.webp)
*Figure: A function and its inverse are mirror images across the diagonal line y = x.*

### Intuition and Rectangle Method

If $y = f(x)$ is a continuous, strictly increasing function passing through the origin $O(0, 0)$ with $f(a) = b$, then its inverse function $y = g(x) = f^{-1}(x)$ is the **mirror image** of $y = f(x)$ across the line $y = x$. Because $(a, b)$ lies on $y = f(x)$, the reflected point $(b, a)$ lies on $y = g(x)$.

![Diagram showing a rectangle partitioned into the area under a function and the area under its inverse](assets/inverse-integral-rectangle.webp)
*Figure: Geometric view of integrating an inverse function: the rectangle area splits into the area under the original function and the area under its inverse.*

Consider the rectangle $OEDF$ formed by the origin $O(0, 0)$, the point $F(a, 0)$ on the $x$-axis, the point $D(a, b)$ (or when $g(x)$ is plotted on $[0, b]$, the bounding rectangle of width $a$ and height $b$ formed with $E(0, b)$ and $F(a, 0)$). When $f(0) = 0$ and $f(a) = b$:
- The area under $y = f(x)$ from $x = 0$ to $x = a$ is $\int_0^a f(x)\,dx$.
- By symmetry across $y = x$, the area between $y = f(x)$ and the $y$-axis from $y = 0$ to $y = b$ is equal to the area under $y = g(x)$ from $x = 0$ to $x = b$, which is $\int_0^b g(x)\,dx$.

Together, these two regions partition the rectangle $OEDF$ of area $a \times b$ without overlap:

$$
\int_0^b g(x)\,dx = \text{Area of rectangle } OEDF - \int_0^a f(x)\,dx = ab - \int_0^a f(x)\,dx
$$

### Step-by-Step Derivation via Substitution

Let $g(x) = f^{-1}(x)$ where $f$ is differentiable and strictly increasing on $[0, a]$ with $f(0) = 0$ and $f(a) = b$.

1. Start with the target integral:
   
   

$$
I = \int_0^b g(x)\,dx
$$

2. Substitute $x = f(u)$, so that $g(x) = g(f(u)) = u$ and $dx = f'(u)\,du$.
3. Update the limits: when $x = 0$, $u = 0$; when $x = b$, $u = a$.
4. Apply integration by parts with first function $u$ and second function $f'(u)$:
   
   

$$
I = \int_0^a u\,f'(u)\,du = \Big[u\,f(u)\Big]_0^a - \int_0^a 1 \times f(u)\,du
$$

5. Evaluate the boundary term:
   
   

$$
I = a\,f(a) - 0 \times f(0) - \int_0^a f(u)\,du = ab - \int_0^a f(x)\,dx
$$

This confirms the geometric rectangle identity algebraically.

| Condition | Rectangle Area | Formula for $\int_0^b g(x)\,dx$ |
| --- | --- | --- |
| $f(0) = 0$ and $f(a) = b$ | $a \times b$ | $ab - \int_0^a f(x)\,dx$ |
| General $f(a) = c$ and $f(b) = d$ | $bd - ac$ | $bd - ac - \int_a^b f(x)\,dx$ |

### Example 1: Integrating the Inverse of a Quintic Polynomial

Find $\int_0^{12} g(x)\,dx$, where $g(x)$ is the inverse of $f(x) = 6x^5 + 4x^3 + 2x$.

**Idea / Strategy:** Solving $y = 6x^5 + 4x^3 + 2x$ for $x$ in terms of $y$ is not possible algebraically. Instead, check if $f(x)$ is strictly increasing, find the $x$-value where $f(x) = 12$, and use the rectangle $OEDF$ formula $\int_0^{12} g(x)\,dx = \text{Area}(OEDF) - \int_0^a f(x)\,dx$.

**Step 1: Verify monotonicity and domain.**
Differentiating $f(x)$ gives:

$$
f'(x) = 30x^4 + 12x^2 + 2 > 0 \quad \text{for all } x \in \mathbb{R}
$$

Since $f'(x) > 0$ everywhere, $f(x)$ is strictly increasing on $\mathbb{R}$, so its inverse $g(x) = f^{-1}(x)$ exists uniquely.

**Step 2: Find the corresponding $x$-limits.**
- At the lower limit $y = 0$: $f(0) = 6(0)^5 + 4(0)^3 + 2(0) = 0$, so $x = 0$.
- At the upper limit $y = 12$: solve $6x^5 + 4x^3 + 2x = 12$. By inspection, at $x = 1$:
  
  

$$
f(1) = 6(1)^5 + 4(1)^3 + 2(1) = 6 + 4 + 2 = 12
$$

  
  Because $f$ is strictly increasing, $x = 1$ is the unique solution.

**Step 3: Apply the rectangle $OEDF$ formula.**
The bounding rectangle $OEDF$ has vertices $O(0, 0)$, $F(1, 0)$, $D(1, 12)$, and $E(0, 12)$, so its area is $1 \times 12 = 12$.

$$
\int_0^{12} g(x)\,dx = \text{Area of rectangle } OEDF - \int_0^1 f(x)\,dx
$$

$$
\int_0^{12} g(x)\,dx = 1 \times 12 - \int_0^1 (6x^5 + 4x^3 + 2x)\,dx
$$

**Step 4: Evaluate the integral.**

$$
\int_0^1 (6x^5 + 4x^3 + 2x)\,dx = \Big[x^6 + x^4 + x^2\Big]_0^1 = (1 + 1 + 1) - 0 = 3
$$

Subtracting from the rectangle area:

$$
\int_0^{12} g(x)\,dx = 12 - 3 = 9\text{ sq. units}
$$

---

## Parametric Form

### Intuition and Area Formulas

When a curve is given parametrically as $x = x(t)$ and $y = y(t)$, a single value of the parameter $t$ traces out a point $(x(t), y(t))$ on the plane. To find the area bounded by the curve and the coordinate axes, you have two choices:

1. **Direct Parametric Integration:** Replace $dx$ with $\frac{dx}{dt}\,dt$ (or $dy$ with $\frac{dy}{dt}\,dt$) and change the limits from $x$-values (or $y$-values) to the corresponding $t$-values.
2. **Eliminate the Parameter $t$:** Combine the equations for $x(t)$ and $y(t)$ to obtain a standard Cartesian equation $F(x, y) = 0$, then integrate or apply standard area and symmetry results.

```mermaid
flowchart TD
    A["Parametric Curve: x = x(t), y = y(t)"] --> B{"Can t be eliminated into a standard conic?"}
    B -- "Yes" --> C["Convert to Cartesian equation F(x, y) = 0"]
    C --> D["Use symmetry or standard area formulas"]
    B -- "No" --> E["Substitute dx = (dx/dt) dt or dy = (dy/dt) dt"]
    E --> F["Convert x-limits to alpha, beta or y-limits to gamma, delta"]
```

### Parametric Area Formulas

If $x = x(t)$ and $y = y(t)$ are differentiable functions of the parameter $t$:

- **Using vertical strips ($y\,dx$):**
  
  

$$
A = \left|\int_{t=\alpha}^{t=\beta} y\,\frac{dx}{dt}\,dt\right|
$$

  
  where $\alpha$ and $\beta$ are the values of $t$ corresponding to the boundary values of $x$.

- **Using horizontal strips ($x\,dy$):**
  
  

$$
A = \left|\int_{t=\gamma}^{t=\delta} x\,\frac{dy}{dt}\,dt\right|
$$

  
  where $\gamma$ and $\delta$ are the values of $t$ corresponding to the boundary values of $y$.

**Sign and Orientation Check:** As $t$ varies from $\alpha$ to $\beta$, $x(t)$ might decrease rather than increase, which flips the sign of the integral. Always take the absolute value (or split at points where $y = 0$ or $\frac{dx}{dt} = 0$) so the area remains positive.

### Example 2: Area Bounded by a Parametric Ellipse

Find the area bounded by the curve $x = 2\cos t$ and $y = 3\sin t$, where $t$ is a parameter.

![Standard ellipse diagram showing semi-major and semi-minor axes](assets/ellipse-axes.webp)
*Figure: An ellipse centered at the origin with horizontal and vertical semi-axes, symmetric across all four quadrants.*

**Idea / Strategy:** Eliminate the parameter $t$ using the identity $\cos^2 t + \sin^2 t = 1$ to recognize the curve as a standard ellipse, then use four-quadrant symmetry to compute the area cleanly.

**Step 1: Eliminate the parameter $t$.**
From the given equations:

$$
\cos t = \frac{x}{2}, \qquad \sin t = \frac{y}{3}
$$

Squaring and adding both equations using $\cos^2 t + \sin^2 t = 1$:

$$
\frac{x^2}{4} + \frac{y^2}{9} = 1
$$

This is an ellipse centered at the origin with semi-axes $2$ (along the $x$-axis) and $3$ (along the $y$-axis).

**Step 2: Apply four-quadrant symmetry.**
Because both $x$ and $y$ appear only with even powers, the curve is symmetric about both the $x$-axis and the $y$-axis, so:

$$
\text{Total Area} = 4 \times (\text{Area in the first quadrant})
$$

In the first quadrant ($x \ge 0, y \ge 0$), $x$ ranges from $0$ to $2$, and solving for $y$ gives:

$$
y = \frac{3}{2}\sqrt{4 - x^2}
$$

**Step 3: Integrate over the first quadrant.**

$$
\text{Area in first quadrant} = \int_0^2 \frac{3}{2}\sqrt{4 - x^2}\,dx
$$

Using $\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right)$ with $a = 2$:

$$
\text{Area in first quadrant} = \frac{3}{2}\left[\frac{x}{2}\sqrt{4 - x^2} + 2\sin^{-1}\left(\frac{x}{2}\right)\right]_0^2
$$

$$
= \frac{3}{2}\left[\left(0 + 2 \times \frac{\pi}{2}\right) - (0 + 0)\right] = \frac{3\pi}{2}
$$

**Step 4: Compute the total area.**

$$
\text{Total Area} = 4 \times \frac{3\pi}{2} = 6\pi\text{ sq. units}
$$

**Alternative Check (Direct Parametric Integration):**
In the first quadrant, as $x = 2\cos t$ goes from $2$ to $0$, $t$ goes from $0$ to $\frac{\pi}{2}$, with $\frac{dx}{dt} = -2\sin t$:

$$
\text{Total Area} = 4\left|\int_0^{\pi/2} (3\sin t)(-2\sin t)\,dt\right| = 24\int_0^{\pi/2} \sin^2 t\,dt = 24 \times \frac{\pi}{4} = 6\pi\text{ sq. units}
$$

---

### Example 3: Area Bounded by a Parametric Parabola and a Line

Find the area bounded by the curve $y = 2t$, $x = t^2$, and the line $y = 3x$, where $t$ is a parameter.

**Idea / Strategy:** Eliminate $t$ to convert the parametric curve into a standard parabola $y^2 = 4ax$, find the intersection points with the line $y = mx$, and evaluate the enclosed area by integration (and verify with the standard parabola-line area formula).

**Step 1: Eliminate the parameter $t$.**
From $y = 2t$, we have $t = \frac{y}{2}$. Substituting into $x = t^2$:

$$
x = \left(\frac{y}{2}\right)^2 = \frac{y^2}{4} \implies y^2 = 4x
$$

Comparing with the standard parabola $y^2 = 4ax$ and line $y = mx$:
- $4a = 4 \implies a = 1$
- $m = 3$

**Step 2: Find the points of intersection.**
Substitute $y = 3x$ into $y^2 = 4x$:

$$
(3x)^2 = 4x \implies 9x^2 - 4x = 0 \implies x(9x - 4) = 0
$$

Thus $x = 0$ (giving $y = 0$) and $x = \frac{4}{9}$ (giving $y = \frac{4}{3}$). Both intersection points lie in the first quadrant, where the upper branch of the parabola is $y = 2\sqrt{x}$.

**Step 3: Check which curve is on top on $\left[0, \frac{4}{9}\right]$.**
Test $x = \frac{1}{9}$:
- On the parabola: $y = 2\sqrt{\frac{1}{9}} = \frac{2}{3}$.
- On the line: $y = 3\left(\frac{1}{9}\right) = \frac{1}{3}$.

Since $\frac{2}{3} > \frac{1}{3}$, the parabola $y = 2\sqrt{x}$ lies above the line $y = 3x$ on $\left[0, \frac{4}{9}\right]$.

**Step 4: Evaluate the definite integral.**

$$
A = \int_0^{4/9} \left(2\sqrt{x} - 3x\right)dx = \left[\frac{4}{3}x^{3/2} - \frac{3}{2}x^2\right]_0^{4/9}
$$

Compute each term at $x = \frac{4}{9}$:
- $\left(\frac{4}{9}\right)^{3/2} = \left(\frac{2}{3}\right)^3 = \frac{8}{27}$, so $\frac{4}{3} \times \frac{8}{27} = \frac{32}{81}$.
- $\left(\frac{4}{9}\right)^2 = \frac{16}{81}$, so $\frac{3}{2} \times \frac{16}{81} = \frac{24}{81}$.

Subtracting:

$$
A = \frac{32}{81} - \frac{24}{81} = \frac{8}{81}\text{ sq. units}
$$

**Standard Formula Verification:** For $y^2 = 4ax$ and $y = mx$, the enclosed area is $\frac{8a^2}{3m^3} = \frac{8(1)^2}{3(3)^3} = \frac{8}{81}\text{ sq. units}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| --- | --- | --- |
| Inverse function integral | $\int_0^b g(x)\,dx = ab - \int_0^a f(x)\,dx$ | $g = f^{-1}$, $f$ strictly monotonic, $f(0) = 0$, $f(a) = b$ |
| Parametric area (vertical strip) | $A = \left|\int_{t=\alpha}^{t=\beta} y\,\frac{dx}{dt}\,dt\right|$ | $\alpha, \beta$ correspond to boundary $x$-values |
| Parametric area (horizontal strip) | $A = \left|\int_{t=\gamma}^{t=\delta} x\,\frac{dy}{dt}\,dt\right|$ | $\gamma, \delta$ correspond to boundary $y$-values |
| Ellipse area | $A = \pi ab$ | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ (or $x = a\cos t, y = b\sin t$) |
| Parabola and line area | $A = \frac{8a^2}{3m^3}$ | $y^2 = 4ax$ and $y = mx$ ($a > 0, m \ne 0$) |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| --- | --- | --- |
| Using $x$-limits directly in a parametric integral | Writing $\int_0^2 (3\sin t)(-2\sin t)\,dt$ using the $x$-limits $0$ and $2$ | Always convert $x$-limits to $t$-limits: $x = 2\cos t \implies t = \frac{\pi}{2}$ at $x = 0$ and $t = 0$ at $x = 2$ |
| Forgetting $\frac{dx}{dt}$ in parametric area | Writing $\int_\alpha^\beta y\,dt$ instead of $\int_\alpha^\beta y\,\frac{dx}{dt}\,dt$ | Always multiply by $\frac{dx}{dt}$ (from $dx = \frac{dx}{dt}\,dt$) |
| Mixing up $x$-limits and $y$-limits for inverse functions | Computing $1 \times 12 - \int_0^{12} f(x)\,dx$ | The integral of $f(x)$ runs over the $x$-interval $[0, a] = [1]$, while the integral of $g(x)$ runs over $[0, b] = [2]$ |
| Ignoring sign changes in $y\,\frac{dx}{dt}$ | Evaluating $\int_0^{2\pi} y\,\frac{dx}{dt}\,dt$ without checking orientation or symmetry | Use absolute value or four-quadrant symmetry when the curve is closed and symmetric |

---

## Quick Check (Try It Yourself)

### Question 1
Let $f(x) = x^3 + x$ and let $g(x) = f^{-1}(x)$. Find $\int_0^{10} g(x)\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Since $f'(x) = 3x^2 + 1 > 0$ for all $x \in \mathbb{R}$, $f$ is strictly increasing. Note that $f(0) = 0$ and $f(2) = 2^3 + 2 = 10$.

Using the rectangle formula with $a = 2$ and $b = 10$:

$$
\int_0^{10} g(x)\,dx = 2 \times 10 - \int_0^2 (x^3 + x)\,dx = 20 - \left[\frac{x^4}{4} + \frac{x^2}{2}\right]_0^2
$$

$$
= 20 - (4 + 2) = 14\text{ sq. units}
$$

</details>

### Question 2
Find the area bounded by the parametric curve $x = 3\cos t$ and $y = 4\sin t$ for $t \in [0, 2\pi]$.

<details>
<summary>Show Answer & Explanation</summary>

Eliminating $t$ via $\cos^2 t + \sin^2 t = 1$:

$$
\frac{x^2}{9} + \frac{y^2}{16} = 1
$$

This is an ellipse with semi-axes $3$ and $4$. By four-quadrant symmetry:

$$
A = 4\int_0^3 \frac{4}{3}\sqrt{9 - x^2}\,dx = \frac{16}{3}\left[\frac{x}{2}\sqrt{9 - x^2} + \frac{9}{2}\sin^{-1}\left(\frac{x}{3}\right)\right]_0^3 = \frac{16}{3}\left(\frac{9\pi}{4}\right) = 12\pi\text{ sq. units}
$$

</details>

### Question 3
Find the area bounded by the parametric curve $x = t^2$, $y = 2t$ and the line $y = 2x$.

<details>
<summary>Show Answer & Explanation</summary>

Eliminating $t = \frac{y}{2}$ gives the parabola $y^2 = 4x$ ($a = 1$), intersecting $y = 2x$ ($m = 2$) at $4x^2 = 4x \implies x = 0, 1$.

$$A = \int_0^1 (2\sqrt{x} - 2x)\,dx = \left[\frac{4}{3}x^{3/2} - x^2\right]_0^1 = \frac{4}{3} - 1 = \frac{1}{3}\text{ sq. units}$$

</details>

