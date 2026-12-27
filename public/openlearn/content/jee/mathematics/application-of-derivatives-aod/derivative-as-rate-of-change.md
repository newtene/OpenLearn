# Rate Measure and Derivative as Rate of Change

## Introduction

Calculus gives us a precise language to describe how one quantity responds when another quantity changes. Whether you are tracking how fast a balloon expands as air is pumped in, how an economist studies changes in investment with respect to interest rate variations, or how a physician measures a patient's response to small changes in drug dosage, the underlying mathematical tool is the same: **the derivative as a rate of change**.

Think of a car's speedometer. Your average speed over a two-hour trip tells you the total distance divided by the total time, but the speedometer needle shows your **instantaneous rate of change** of distance with respect to time at one exact moment. In JEE Mathematics, this chapter **Rate Measure** (the opening topic of Application of Derivatives) translates that physical intuition into exact algebraic and geometric relationships.

**Prerequisites:**
- Basic differentiation rules (power rule, chain rule)
- Standard mensuration formulas (area and circumference of a circle, area of a square, volume and surface area of a cube and a right circular cone)

## Derivative as a Rate of Change

Whenever one quantity $y$ varies with another quantity $x$ according to a rule $y = f(x)$, a small change $\Delta x$ in $x$ produces a corresponding change $\Delta y = f(x + \Delta x) - f(x)$ in $y$. The **average rate of change** of $y$ with respect to $x$ over this interval is:

![Graph showing a curve and its tangent line illustrating the derivative as the instantaneous rate of change](assets/derivative-tangent.webp)
*Figure: Geometric view of the derivative dy/dx as the instantaneous rate of change along a curve.*

$$
\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}
$$

Taking the limit as the increment $\Delta x \to 0$ gives the **instantaneous rate of change** of $y$ with respect to $x$, which is the derivative:

$$
\frac{dy}{dx} = f'(x) = \lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}
$$

To find the rate of change at a specific value $x = a$, we evaluate the derivative at that point, written as:

$$
\left.\frac{dy}{dx}\right|_{x = a} \quad \text{or} \quad f'(a)
$$

### Interpreting Sign, Units, and Independent Variables

| Feature | Meaning | Example |
| :--- | :--- | :--- |
| $\frac{dy}{dx} > 0$ | $y$ increases as $x$ increases | Area of a circle grows as radius grows |
| $\frac{dy}{dx} < 0$ | $y$ decreases as $x$ increases | Height of water drops as a tank drains |
| Units | $\frac{\text{Unit of } y}{\text{Unit of } x}$ | $\text{cm}^2/\text{cm}$ for area w.r.t. radius |
| Choice of variable | Rate depends on what is in the denominator | $\frac{dA}{dr} \neq \frac{dA}{dD}$ for circle area $A$ |

Even though "rate of change" naturally brings time $t$ to mind, we can take the rate of change with respect to **any** independent variable such as radius, diameter, interest rate, or dosage as long as $y$ is expressed as a function of that variable.

### Example 1: Rate of Increase of a Circle's Area with Respect to Radius and Diameter

**Problem:** How fast does the area of a circle increase when its radius is $5\text{ cm}$:
1. with respect to its radius?
2. with respect to its diameter?

**Idea / Strategy:** Express the circle's area $A$ directly in terms of the variable in the denominator first $r$, then $D$ before differentiating. Remember that when $r = 5\text{ cm}$, the diameter is $D = 2r = 10\text{ cm}$.

**Step 1: Rate of change with respect to radius $r$**

The area of a circle of radius $r$ ($r > 0$) is:

$$
A = \pi r^2
$$

Differentiate both sides with respect to $r$:

$$
\frac{dA}{dr} = \frac{d}{dr}(\pi r^2) = 2\pi r
$$

Evaluate at $r = 5\text{ cm}$:

$$
\left.\frac{dA}{dr}\right|_{r = 5} = 2\pi(5) = 10\pi\text{ cm}^2/\text{cm}
$$

**Step 2: Rate of change with respect to diameter $D$**

Since $D = 2r$, we have $r = \frac{D}{2}$. Substitute this into the area formula:

$$
A = \pi \left(\frac{D}{2}\right)^2 = \frac{\pi}{4} D^2
$$

Differentiate both sides with respect to $D$:

$$
\frac{dA}{dD} = \frac{\pi}{4} \cdot 2D = \frac{\pi}{2} D
$$

When $r = 5\text{ cm}$, the diameter is $D = 2(5) = 10\text{ cm}$. Evaluate at $D = 10\text{ cm}$:

$$
\left.\frac{dA}{dD}\right|_{D = 10} = \frac{\pi}{2}(10) = 5\pi\text{ cm}^2/\text{cm}
$$

**Check:** Notice that $\frac{dA}{dD} = \frac{dA}{dr} \cdot \frac{dr}{dD} = (10\pi) \cdot \left(\frac{1}{2}\right) = 5\pi\text{ cm}^2/\text{cm}$, which confirms both results.

## Related Rates of Change with Respect to Time

In many physical and geometric problems, two or more quantities $x$ and $y$ both change over time $t$. Even if we are not given explicit formulas $x(t)$ and $y(t)$, we usually know an equation linking $x$ and $y$ (for example, from geometry). Differentiating that equation with respect to $t$ via the **Chain Rule** links their rates of change:

$$
\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}
$$

```mermaid
flowchart TD
    A["Identify changing quantities and given rate(s)"] --> B["Write the geometric or algebraic relation"]
    B --> C{"More than two variables?"}
    C -- "Yes" --> D["Use constraint to eliminate extra variables"]
    C -- "No" --> E["Differentiate both sides w.r.t. time t"]
    D --> E
    E --> F["Substitute instantaneous values and solve"]
```

Always **differentiate first, substitute instantaneous values second**. Plugging in a specific number like $x = 4\text{ cm}$ before differentiating turns a variable into a constant and makes its derivative wrongly become zero.

### Example 2: Rate of Increase of a Cube's Surface Area from Volume Rate

**Problem:** The volume of a cube is increasing at a rate of $7\text{ cm}^3/\text{sec}$. How fast is the surface area increasing when the length of an edge is $4\text{ cm}$?

**Idea / Strategy:** Connect volume $V$ and surface area $S$ through the edge length $x$. Differentiate $V = x^3$ with respect to $t$ to find $\frac{dx}{dt}$, then differentiate $S = 6x^2$ with respect to $t$ and substitute $\frac{dx}{dt}$ and $x = 4\text{ cm}$.

**Step 1: Relate $\frac{dV}{dt}$ and $\frac{dx}{dt}$**

Let $x$ (in $\text{cm}$, $x > 0$) be the edge length of the cube at time $t$. The volume is:

$$
V = x^3
$$

Differentiate both sides with respect to $t$:

$$
\frac{dV}{dt} = 3x^2 \frac{dx}{dt}
$$

We are given $\frac{dV}{dt} = 7\text{ cm}^3/\text{sec}$, so:

$$
7 = 3x^2 \frac{dx}{dt} \implies \frac{dx}{dt} = \frac{7}{3x^2}\text{ cm/sec}
$$

**Step 2: Relate $\frac{dS}{dt}$ and $\frac{dx}{dt}$**

The total surface area of the cube is:

$$
S = 6x^2
$$

Differentiate both sides with respect to $t$:

$$
\frac{dS}{dt} = 12x \frac{dx}{dt}
$$

Substitute $\frac{dx}{dt} = \frac{7}{3x^2}$:

$$
\frac{dS}{dt} = 12x \cdot \frac{7}{3x^2} = \frac{28}{x}
$$

**Step 3: Evaluate at $x = 4\text{ cm}$**

$$
\left.\frac{dS}{dt}\right|_{x = 4} = \frac{28}{4} = 7\text{ cm}^2/\text{sec}
$$

Thus, the surface area of the cube is increasing at $7\text{ cm}^2/\text{sec}$.

### Example 3: Rate of Increase of Area of an Inscribed Square in a Growing Circle

**Problem:** If the area of a circle increases at a rate of $2\text{ cm}^2/\text{sec}$, find the rate at which the area of the inscribed square increases.

![Square inscribed inside a circle with diagonals meeting at the center](assets/inscribed-square-circle.webp)
*Figure: A square inscribed in a circle: the diagonals meet at the center and have length equal to the circle's diameter 2r.*

**Idea / Strategy:** Express both the circle's area $A_1$ and the inscribed square's area $A_2$ in terms of the circle's radius $r$. Notice that we are **not** given the value of $r$ so instead of solving for $\frac{dr}{dt}$ alone, solve for the product $r\frac{dr}{dt}$ and substitute it directly.

**Step 1: Find the area of the inscribed square in terms of $r$**

For a square inscribed in a circle of radius $r$ ($r > 0$), the diagonal of the square equals the diameter $2r$ of the circle. Equivalently, dropping a perpendicular from the center to a side creates a $45^\circ$ right triangle with hypotenuse $r$, so half the side length is $r\cos 45^\circ = \frac{r}{\sqrt{2}}$, making the full side $s = \sqrt{2}\,r$.

Therefore, the area of the circle $A_1$ and the area of the inscribed square $A_2$ are:

$$
A_1 = \pi r^2, \qquad A_2 = s^2 = (\sqrt{2}\,r)^2 = 2r^2
$$

**Step 2: Differentiate both area equations with respect to $t$**

$$
\frac{dA_1}{dt} = 2\pi r \frac{dr}{dt}, \qquad \frac{dA_2}{dt} = 4r \frac{dr}{dt}
$$

**Step 3: Eliminate $r\frac{dr}{dt}$**

We are given $\frac{dA_1}{dt} = 2\text{ cm}^2/\text{sec}$. Substituting this into the first equation:

$$
2 = 2\pi r \frac{dr}{dt} \implies r \frac{dr}{dt} = \frac{1}{\pi}
$$

Now substitute $r \frac{dr}{dt} = \frac{1}{\pi}$ into the expression for $\frac{dA_2}{dt}$:

$$
\frac{dA_2}{dt} = 4 \left(r \frac{dr}{dt}\right) = 4 \cdot \frac{1}{\pi} = \frac{4}{\pi}\text{ cm}^2/\text{sec}
$$

Thus, the area of the inscribed square increases at a constant rate of $\frac{4}{\pi}\text{ cm}^2/\text{sec}$, independent of the radius $r$.

### Example 4: Rate of Increase of Height of a Conical Sand Pile

**Problem:** Sand is pouring from a pipe at the rate of $12\text{ cm}^3/\text{s}$. The falling sand forms a cone on the ground in such a way that the height of the cone is always one-sixth of the radius of the base. How fast is the height of the sand cone increasing when the height is $4\text{ cm}$?

![Right circular cone with base radius r and height h labeled](assets/cone-radius-height.webp)
*Figure: Right circular cone showing base radius r and vertical height h.*

**Idea / Strategy:** The cone's volume $V = \frac{1}{3}\pi r^2 h$ involves two variables, $r$ and $h$. Since we want $\frac{dh}{dt}$ and are given $h = \frac{r}{6}$, eliminate $r$ by writing $r = 6h$ *before* differentiating with respect to $t$.

**Step 1: Express volume $V$ solely in terms of height $h$**

The volume of a right circular cone is:

$$
V = \frac{1}{3}\pi r^2 h
$$

Given that $h = \frac{r}{6}$ ($r > 0, h > 0$), we have $r = 6h$. Substitute $r = 6h$ into the volume formula:

$$
V = \frac{1}{3}\pi (6h)^2 h = \frac{1}{3}\pi (36h^2) h = 12\pi h^3
$$

**Step 2: Differentiate with respect to time $t$**

$$
\frac{dV}{dt} = 12\pi \cdot 3h^2 \frac{dh}{dt} = 36\pi h^2 \frac{dh}{dt}
$$

**Step 3: Substitute $\frac{dV}{dt} = 12\text{ cm}^3/\text{s}$ and $h = 4\text{ cm}$**

$$
12 = 36\pi (4)^2 \frac{dh}{dt}
$$

$$
\frac{dh}{dt} = \frac{12}{36\pi \cdot 16} = \frac{1}{3 \cdot 16\pi} = \frac{1}{48\pi}\text{ cm/sec}
$$

Thus, when the height is $4\text{ cm}$, the height of the sand cone is increasing at $\frac{1}{48\pi}\text{ cm/sec}$.

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Rate of change of $y$ w.r.t. $x$ | $\frac{dy}{dx} = f'(x)$ | $y = f(x)$ differentiable at $x$ |
| Rate of change at $x = a$ | $\left.\frac{dy}{dx}\right\|_{x = a} = f'(a)$ | $f$ differentiable at $x = a$ |
| Related rates (Chain Rule) | $\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}$ | $x, y$ differentiable functions of $t$ |
| Circle area & circumference | $A = \pi r^2 = \frac{\pi}{4}D^2,\quad C = 2\pi r$ | $r > 0,\quad D = 2r$ |
| Inscribed square area | $A_{\text{sq}} = 2r^2$ | Square inscribed in circle of radius $r > 0$ |
| Cube volume & surface area | $V = x^3,\quad S = 6x^2$ | Edge length $x > 0$ |
| Cone volume | $V = \frac{1}{3}\pi r^2 h$ | Base radius $r > 0$, height $h > 0$ |

## Common Mistakes and JEE Traps

- **Wrong:** Substituting the given numerical value (like $r = 5$ or $h = 4$) into the formula *before* differentiating. That turns the expression into a constant whose derivative is $0$.
  **Right:** Always differentiate the general variable equation first, and substitute the instantaneous value only *after* taking the derivative.
- **Wrong:** Computing $\frac{dA}{dr}$ when the question asks for the rate of change of area with respect to diameter $D$.
  **Right:** Express $A$ in terms of $D$ first ($A = \frac{\pi}{4}D^2$), or multiply $\frac{dA}{dr}$ by $\frac{dr}{dD} = \frac{1}{2}$, and evaluate at $D = 2r$.
- **Wrong:** Differentiating $V = \frac{1}{3}\pi r^2 h$ while treating $r$ as a constant when $r$ also changes with $h$.
  **Right:** Use the given geometric constraint (such as $h = \frac{r}{6} \implies r = 6h$) to express $V$ in terms of a single variable before differentiating.

## Quick Check (Try It Yourself)

### Question 1
If the area of a circle is $A = \pi r^2$, find the rate of change of $A$ with respect to its radius $r$ when $r = 7\text{ cm}$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating $A = \pi r^2$ with respect to $r$ gives:

$$
\frac{dA}{dr} = 2\pi r
$$

Substituting $r = 7\text{ cm}$:

$$
\left.\frac{dA}{dr}\right|_{r = 7} = 2\pi(7) = 14\pi\text{ cm}^2/\text{cm}
$$

</details>

### Question 2
The volume of a cube is increasing at $12\text{ cm}^3/\text{s}$. How fast is the edge length $x$ increasing when $x = 2\text{ cm}$?

<details>
<summary>Show Answer & Explanation</summary>

Since $V = x^3$, differentiating with respect to $t$ gives:

$$
\frac{dV}{dt} = 3x^2 \frac{dx}{dt}
$$

Substituting $\frac{dV}{dt} = 12$ and $x = 2$:

$$
12 = 3(2)^2 \frac{dx}{dt} = 12 \frac{dx}{dt} \implies \frac{dx}{dt} = 1\text{ cm/s}
$$

</details>

### Question 3
The area of a circle increases at $4\pi\text{ cm}^2/\text{s}$. At what rate is its radius increasing when $r = 2\text{ cm}$?

<details>
<summary>Show Answer & Explanation</summary>

Since $A = \pi r^2$, differentiating with respect to $t$ gives:

$$
\frac{dA}{dt} = 2\pi r \frac{dr}{dt}
$$

Substituting $\frac{dA}{dt} = 4\pi$ and $r = 2$:

$$
4\pi = 2\pi(2) \frac{dr}{dt} = 4\pi \frac{dr}{dt} \implies \frac{dr}{dt} = 1\text{ cm/s}
$$

</details>

