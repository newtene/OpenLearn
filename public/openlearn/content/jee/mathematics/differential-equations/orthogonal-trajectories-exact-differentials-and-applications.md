# Orthogonal Trajectories, Exact Differentials, and Applications

## Introduction

Imagine looking at a weather map showing concentric isobars (lines of constant atmospheric pressure) alongside arrows showing wind direction. Everywhere the wind crosses an isobar, it does so at a right angle. In mathematics, those wind paths are the **orthogonal trajectories** of the isobar family. The same geometry appears in electric field lines crossing equipotential surfaces, heat flow crossing isotherms, and streamlines crossing equipotential curves in fluid mechanics.

To find such perpendicular families and to solve the resulting differential equations quickly you need two complementary tools:
1. A systematic **working rule** for converting the differential equation of one family of curves into the differential equation of its perpendicular family (in both Cartesian and polar coordinates).
2. Fluency with **exact differentials**, which lets you recognize standard combinations like $x\,dy + y\,dx$ or $\frac{x\,dy - y\,dx}{x^2 + y^2}$ on sight and integrate them in a single line.

**Prerequisites:** You should be comfortable differentiating implicit equations, separating variables, integrating standard algebraic and trigonometric functions, and applying the Fundamental Theorem of Calculus to differentiate integrals with variable limits.

---

## Trajectories and Orthogonal Trajectories

![Family of parabolas intersected at right angles by their orthogonal trajectories](assets/parabolas-orthogonal-trajectories.webp)
*Figure: A family of parabolas (one family of curves) cut orthogonally at every intersection point by its orthogonal trajectories.*

### Definitions

A **trajectory** of a given family of curves is a curve that cuts every member of the given family according to a specified law (for example, at a fixed angle).

An **orthogonal trajectory** is a special case where each trajectory cuts every member of the given family at a **right angle** ($90^\circ$).

If a family of curves is its own orthogonal family meaning every member of the family intersects every other member of the *same* family at $90^\circ$ then the family is called **self-orthogonal**.

### Working Rule for Finding Orthogonal Trajectories

Suppose a family of curves is given by $F(x, y, c) = 0$ in Cartesian coordinates (or $F(r, \theta, c) = 0$ in polar coordinates), where $c$ is an arbitrary parameter. At any point of intersection $(x, y)$, the tangent to the given curve has slope $m_1 = \frac{dy}{dx}$. For another curve to cut it orthogonally, its tangent slope $m_2$ at that point must satisfy $m_1 m_2 = -1$, so $m_2 = -\frac{1}{m_1} = -\frac{dx}{dy}$.

```mermaid
flowchart TD
    A["Given family of curves F(x, y, c) = 0 or F(r, θ, c) = 0"] --> B["Step 1: Differentiate and eliminate parameter c to form the DE"]
    B --> C{"Coordinate system?"}
    C -->|Cartesian| D["Step 2: Replace dy/dx with -dx/dy"]
    C -->|Polar| E["Step 2: Replace dr/dθ with -r² dθ/dr"]
    D --> F["Step 3: Solve the new DE to get the orthogonal trajectories"]
    E --> F
```

Follow these three steps:
1. **Form the differential equation** of the given family of curves by differentiating and eliminating the arbitrary constant $c$.
2. **Replace the derivative** to enforce perpendicularity:
   - **Cartesian form:** Replace $\frac{dy}{dx}$ with $-\frac{1}{dy/dx} = -\frac{dx}{dy}$.
   - **Polar form:** Replace $\frac{dr}{d\theta}$ with $-r^2 \frac{d\theta}{dr}$.
3. **Solve the new differential equation** to obtain the equation of the orthogonal trajectories.

### Self-Orthogonal Families

To test whether a family of curves is **self-orthogonal**, form its differential equation $f\left(x, y, \frac{dy}{dx}\right) = 0$ and replace $\frac{dy}{dx}$ by $-\frac{dx}{dy}$. If the resulting differential equation is **identical** to the original differential equation, then the family is self-orthogonal.

---

### Example 1: Finding a Parameter so Parabolas Are Orthogonal to Ellipses

Find the value of $k$ such that the family of parabolas $y = cx^2 + k$ is the orthogonal trajectory of the family of ellipses $x^2 + 2y^2 - y = c$.

**Idea / Strategy:** Start with the given family of ellipses, eliminate its parameter $c$ to get its differential equation, replace $\frac{dy}{dx}$ by $-\frac{dx}{dy}$, integrate, and compare the resulting parabola equation with $y = cx^2 + k$.

**Step 1: Form the differential equation of the ellipses.**  
Differentiate $x^2 + 2y^2 - y = c$ with respect to $x$:

$$
2x + 4y\frac{dy}{dx} - \frac{dy}{dx} = 0
$$

Factor out $\frac{dy}{dx}$:

$$
2x + (4y - 1)\frac{dy}{dx} = 0
$$

Notice that the arbitrary constant $c$ has been eliminated.

**Step 2: Replace $\frac{dy}{dx}$ with $-\frac{dx}{dy}$.**  
Substituting $-\frac{1}{dy/dx}$ for $\frac{dy}{dx}$ gives the differential equation of the orthogonal trajectories:

$$
2x + \frac{1 - 4y}{dy/dx} = 0 \implies \frac{dy}{dx} = \frac{4y - 1}{2x}
$$

**Step 3: Separate variables and integrate.**  
Assuming $4y - 1 \neq 0$ and $x \neq 0$:

$$
\int \frac{dy}{4y - 1} = \int \frac{dx}{2x}
$$

$$
\frac{1}{4}\ln|4y - 1| = \frac{1}{2}\ln|x| + \frac{1}{2}\ln a
$$

where $a > 0$ is an arbitrary constant. Multiply through by $4$:

$$
\ln|4y - 1| = 2\ln|x| + 2\ln a = \ln(a^2 x^2)
$$

Exponentiating both sides (and absorbing the sign into a general constant $C = \pm a^2 / 4$):

$$
4y - 1 = a^2 x^2 \implies y = \frac{a^2}{4}x^2 + \frac{1}{4}
$$

**Step 4: Compare with the given family of parabolas.**  
This matches $y = cx^2 + k$ with $c = \frac{a^2}{4}$ and $k = \frac{1}{4}$. Therefore, $k = \frac{1}{4}$.

---

### Example 2: Proving a Confocal Conic Family Is Self-Orthogonal

Prove that $\frac{x^2}{1 + \lambda} + \frac{y^2}{4 + \lambda} = 1$ (where $\lambda$ is a parameter, $\lambda \neq -1, -4$) is a self-orthogonal family of curves.

![Pencils of confocal ellipses and hyperbolas intersecting at right angles](assets/confocal-ellipses-hyperbolas.webp)
*Figure: Confocal ellipses and hyperbolas: a classic self-orthogonal family where every member intersects every other member at 90 degrees.*

**Idea / Strategy:** Differentiate once to get a second relation involving $\lambda$, solve for $\lambda$ in terms of $x, y, \frac{dy}{dx}$, substitute back to eliminate $\lambda$, and check if replacing $\frac{dy}{dx}$ with $-\frac{dx}{dy}$ leaves the differential equation unchanged.

**Step 1: Differentiate the family equation with respect to $x$.**  
Let:

$$
\frac{x^2}{1 + \lambda} + \frac{y^2}{4 + \lambda} = 1 \qquad \text{...(i)}
$$

Differentiating both sides with respect to $x$ and dividing by $2$:

$$
\frac{x}{1 + \lambda} + \frac{y}{4 + \lambda}\frac{dy}{dx} = 0 \qquad \text{...(ii)}
$$

**Step 2: Solve for $\lambda$, $1 + \lambda$, and $4 + \lambda$.**  
Multiply (ii) by $(1 + \lambda)(4 + \lambda)$:

$$
x(4 + \lambda) + y(1 + \lambda)\frac{dy}{dx} = 0
$$

Group terms containing $\lambda$:

$$
\lambda\left(x + y\frac{dy}{dx}\right) = -\left(4x + y\frac{dy}{dx}\right)
$$

Assuming $x + y\frac{dy}{dx} \neq 0$:

$$
\lambda = \frac{-\left(4x + y\frac{dy}{dx}\right)}{x + y\frac{dy}{dx}}
$$

Now compute $1 + \lambda$ and $4 + \lambda$:

$$
1 + \lambda = \frac{\left(x + y\frac{dy}{dx}\right) - \left(4x + y\frac{dy}{dx}\right)}{x + y\frac{dy}{dx}} = \frac{-3x}{x + y\frac{dy}{dx}}
$$

$$
4 + \lambda = \frac{4\left(x + y\frac{dy}{dx}\right) - \left(4x + y\frac{dy}{dx}\right)}{x + y\frac{dy}{dx}} = \frac{3y\frac{dy}{dx}}{x + y\frac{dy}{dx}}
$$

**Step 3: Substitute into (i) to obtain the differential equation.**  

$$
\frac{x^2\left(x + y\frac{dy}{dx}\right)}{-3x} + \frac{y^2\left(x + y\frac{dy}{dx}\right)}{3y\frac{dy}{dx}} = 1
$$

For $x \neq 0$ and $y \neq 0$, simplify and multiply both sides by $-3$:

$$
\left(x + y\frac{dy}{dx}\right)\left(x - \frac{y}{dy/dx}\right) = -3
$$

Writing $\frac{1}{dy/dx} = \frac{dx}{dy}$:

$$
\left(x + y\frac{dy}{dx}\right)\left(x - y\frac{dx}{dy}\right) = -3 \qquad \text{...(iii)}
$$

**Step 4: Apply the orthogonality substitution.**  
Replace $\frac{dy}{dx}$ by $-\frac{dx}{dy}$ (which simultaneously replaces $\frac{dx}{dy}$ by $-\frac{dy}{dx}$):

$$
\left(x - y\frac{dx}{dy}\right)\left(x + y\frac{dy}{dx}\right) = -3 \qquad \text{...(iv)}
$$

Equation (iv) is identical to equation (iii). Hence, every member of the family cuts every other member orthogonally, proving the family is **self-orthogonal**.

---

## Twelve Exact Differentials to Remember

When solving differential equations especially those arising from geometry or orthogonal trajectories you will frequently encounter expressions combining $x\,dy$, $y\,dx$, $x\,dx$, and $y\,dy$. Instead of forcing a substitution or searching for an integrating factor from scratch, you can recognize these expressions as **exact differentials** $d(u(x, y))$ and integrate them immediately using $\int d(u) = u + C$.

Each formula below follows directly from the product rule, quotient rule, or chain rule:

| # | Differential Expression | Exact Differential Form | Domain / Condition |
|---|---|---|---|
| 1 | $x\,dy + y\,dx$ | $d(xy)$ | All real $x, y$ |
| 2 | $\dfrac{x\,dy - y\,dx}{x^2}$ | $d\!\left(\dfrac{y}{x}\right)$ | $x \neq 0$ |
| 3 | $\dfrac{y\,dx - x\,dy}{y^2}$ | $d\!\left(\dfrac{x}{y}\right)$ | $y \neq 0$ |
| 4 | $\dfrac{x\,dy + y\,dx}{xy}$ | $d(\ln(xy))$ | $xy > 0$ (or $\ln\|xy\|$) |
| 5 | $\dfrac{dx + dy}{x + y}$ | $d(\ln(x + y))$ | $x + y > 0$ (or $\ln\|x+y\|$) |
| 6 | $\dfrac{x\,dy - y\,dx}{xy}$ | $d\!\left(\ln\dfrac{y}{x}\right)$ | $\dfrac{y}{x} > 0$ |
| 7 | $\dfrac{y\,dx - x\,dy}{xy}$ | $d\!\left(\ln\dfrac{x}{y}\right)$ | $\dfrac{x}{y} > 0$ |
| 8 | $\dfrac{x\,dy - y\,dx}{x^2 + y^2}$ | $d\!\left(\tan^{-1}\dfrac{y}{x}\right)$ | $x \neq 0$ |
| 9 | $\dfrac{y\,dx - x\,dy}{x^2 + y^2}$ | $d\!\left(\tan^{-1}\dfrac{x}{y}\right)$ | $y \neq 0$ |
| 10 | $\dfrac{x\,dx + y\,dy}{x^2 + y^2}$ | $d\!\left(\ln\sqrt{x^2 + y^2}\right)$ | $(x, y) \neq (0, 0)$ |
| 11 | $\dfrac{x\,dy + y\,dx}{x^2 y^2}$ | $d\!\left(-\dfrac{1}{xy}\right)$ | $x \neq 0,\; y \neq 0$ |
| 12 | $\dfrac{y e^x\,dx - e^x\,dy}{y^2}$ | $d\!\left(\dfrac{e^x}{y}\right)$ | $y \neq 0$ |

*Note:* By symmetry with #12, $\dfrac{x e^y\,dy - e^y\,dx}{x^2} = d\!\left(\dfrac{e^y}{x}\right)$ for $x \neq 0$ is also useful in JEE problems.

---

### Example 3: Solving a Differential Equation via $d(xy)$

Solve the differential equation:

$$
\frac{y + \sin x \cos^2(xy)}{\cos^2(xy)}\,dx + \left(\frac{x}{\cos^2(xy)} + \sin y\right)dy = 0
$$

**Idea / Strategy:** Split the fraction in the $dx$ term to group $y\,dx$ and $x\,dy$ over the common denominator $\cos^2(xy)$, then recognize $y\,dx + x\,dy = d(xy)$.

**Step 1: Rearrange and group terms.**  
Separate the terms over $\cos^2(xy)$:

$$
\frac{y\,dx + x\,dy}{\cos^2(xy)} + \sin x\,dx + \sin y\,dy = 0
$$

**Step 2: Apply the exact differential $x\,dy + y\,dx = d(xy)$.**  
Since $\frac{1}{\cos^2(xy)} = \sec^2(xy)$ and $y\,dx + x\,dy = d(xy)$:

$$
\sec^2(xy)\,d(xy) + \sin x\,dx + \sin y\,dy = 0
$$

**Step 3: Express every term as an exact differential and integrate.**  

$$
d(\tan(xy)) + d(-\cos x) + d(-\cos y) = 0
$$

Integrating both sides gives:

$$
\tan(xy) - \cos x - \cos y = c
$$

where $c$ is an arbitrary constant (valid where $\cos(xy) \neq 0$).

---

### Example 4: Combining Polar Transformation and Exact Differentials

Solve the differential equation:

$$
\frac{x + y\frac{dy}{dx}}{y - x\frac{dy}{dx}} = x^2 + 2y^2 + \frac{y^4}{x^2}
$$

**Idea / Strategy:** Rewrite the right-hand side as $\frac{(x^2 + y^2)^2}{x^2}$ and multiply numerator and denominator on the left by $dx$ to reveal $x\,dx + y\,dy$ and $y\,dx - x\,dy$, which convert cleanly to polar coordinates.

**Step 1: Rewrite the differential equation in differential form.**  
Note that $x^2 + 2y^2 + \frac{y^4}{x^2} = \frac{x^4 + 2x^2y^2 + y^4}{x^2} = \frac{(x^2 + y^2)^2}{x^2}$ (for $x \neq 0$). Thus:

$$
\frac{x\,dx + y\,dy}{y\,dx - x\,dy} = \frac{(x^2 + y^2)^2}{x^2}
$$

**Step 2: Transform to polar coordinates.**  
Substitute $x = r\cos\theta$ and $y = r\sin\theta$. Then:
- $x^2 + y^2 = r^2$
- $x\,dx + y\,dy = r\,dr$
- $x\,dy - y\,dx = r^2\,d\theta \implies y\,dx - x\,dy = -r^2\,d\theta$

Substituting these into the differential equation:

$$
\frac{r\,dr}{-r^2\,d\theta} = \frac{(r^2)^2}{r^2 \cos^2\theta}
$$

Simplify both sides (for $r \neq 0$, $\cos\theta \neq 0$):

$$
-\frac{dr}{r\,d\theta} = \frac{r^2}{\cos^2\theta} \implies \frac{dr}{r^3} = -\sec^2\theta\,d\theta
$$

**Step 3: Integrate and convert back to Cartesian coordinates.**  

$$
\int r^{-3}\,dr = -\int \sec^2\theta\,d\theta
$$

$$
-\frac{1}{2r^2} = -\tan\theta + c
$$

Substituting $r^2 = x^2 + y^2$ and $\tan\theta = \frac{y}{x}$ (and setting $K = -c$):

$$
\frac{1}{2(x^2 + y^2)} = \frac{y}{x} + K
$$

---

## Applications: Curve Recovery, Extrema, and Integral Equations

Differential equations frequently appear in JEE problems disguised as:
1. **Second-order curve problems**, where $\frac{d^2y}{dx^2}$ is given along with local extremum information (remember: at a smooth local extremum, $\frac{dy}{dx} = 0$, which supplies the missing boundary condition for the first integration!).
2. **Integral equations**, where an unknown function $y(t)$ appears inside definite integrals with variable upper limit $x$. Applying the **Leibniz rule** (differentiating under the integral sign / Fundamental Theorem of Calculus: $\frac{d}{dx}\int_0^x g(t)\,dt = g(x)$) converts the integral equation into a differential equation.

---

### Example 5: Curve Recovery and Global Extrema from $\frac{d^2y}{dx^2}$

For a certain curve $y = f(x)$ satisfying $\frac{d^2y}{dx^2} = 6x - 4$, $f(x)$ has a local minimum value $5$ when $x = 1$. Find the equation of the curve and also the global maximum and global minimum values of $f(x)$ given that $0 \le x \le 2$.

**Idea / Strategy:** Integrate $\frac{d^2y}{dx^2}$ twice to get $f(x)$ with two arbitrary constants $A$ and $B$. Use the local minimum condition at $x = 1$ ($f'(1) = 0$ and $f(1) = 5$) to find $A$ and $B$, then evaluate $f(x)$ at all critical points inside $(0, 2)$ and at the endpoints $x = 0, 2$.

**Step 1: Integrate $\frac{d^2y}{dx^2} = 6x - 4$ to find $\frac{dy}{dx}$.**  

$$
\frac{dy}{dx} = \int (6x - 4)\,dx = 3x^2 - 4x + A
$$

Since $f(x)$ has a local minimum at $x = 1$ and $f$ is differentiable, $\left.\frac{dy}{dx}\right|_{x=1} = 0$:

$$
3(1)^2 - 4(1) + A = 0 \implies A = 1
$$

Hence:

$$
\frac{dy}{dx} = 3x^2 - 4x + 1 \qquad \text{...(i)}
$$

**Step 2: Integrate again to find $y = f(x)$.**  

$$
y = \int (3x^2 - 4x + 1)\,dx = x^3 - 2x^2 + x + B
$$

Since $f(1) = 5$:

$$
(1)^3 - 2(1)^2 + 1 + B = 5 \implies B = 5
$$

Thus, the equation of the curve is:

$$
y = x^3 - 2x^2 + x + 5
$$

**Step 3: Classify critical points and find global extrema on $[1]$.**  
From (i), set $\frac{dy}{dx} = 0$:

$$
3x^2 - 4x + 1 = 0 \implies (3x - 1)(x - 1) = 0 \implies x = \frac{1}{3},\; x = 1
$$

Check the second derivative $\frac{d^2y}{dx^2} = 6x - 4$ at each critical point:
- At $x = \frac{1}{3}$: $\frac{d^2y}{dx^2} = 6\left(\frac{1}{3}\right) - 4 = -2 < 0$, so $x = \frac{1}{3}$ is a local maximum.
- At $x = 1$: $\frac{d^2y}{dx^2} = 6(1) - 4 = 2 > 0$, confirming $x = 1$ is a local minimum.

Now evaluate $f(x)$ at the critical points and the interval endpoints $x = 0$ and $x = 2$:

| $x$ | Role in $[1]$ | $f(x) = x^3 - 2x^2 + x + 5$ |
|---|---|---|
| $0$ | Left endpoint | $f(0) = 5$ |
| $\frac{1}{3}$ | Local maximum | $f\!\left(\frac{1}{3}\right) = \frac{1}{27} - \frac{2}{9} + \frac{1}{3} + 5 = \frac{139}{27}$ |
| $1$ | Local minimum | $f(1) = 5$ |
| $2$ | Right endpoint | $f(2) = 8 - 8 + 2 + 5 = 7$ |

Since $\frac{139}{27} \approx 5.15 < 7$, the **global maximum value is $7$** (at $x = 2$) and the **global minimum value is $5$** (attained at $x = 0$ and $x = 1$).

---

### Example 6: Solving an Integral Equation by Differentiation

Solve the integral equation:

$$
x \int_0^x y(t)\,dt = (x + 1) \int_0^x t y(t)\,dt, \quad x > 0
$$

**Idea / Strategy:** Differentiate both sides with respect to $x$ using the product rule and the Fundamental Theorem of Calculus. The $x y(x)$ terms cancel, leaving a simpler integral equation. Differentiate a second time to eliminate all integrals and obtain a separable first-order differential equation.

**Step 1: Differentiate both sides with respect to $x$ for the first time.**  
Applying the product rule on both sides:

$$
x y(x) + 1 \cdot \int_0^x y(t)\,dt = (x + 1) \cdot x y(x) + 1 \cdot \int_0^x t y(t)\,dt
$$

Expand $(x + 1)x y(x) = x^2 y(x) + x y(x)$ and cancel $x y(x)$ from both sides:

$$
\int_0^x y(t)\,dt = x^2 y(x) + \int_0^x t y(t)\,dt
$$

**Step 2: Differentiate a second time with respect to $x$.**  

$$
y(x) = x^2 y'(x) + 2x y(x) + x y(x)
$$

Combine like terms:

$$
y(x) = x^2 y'(x) + 3x y(x) \implies (1 - 3x)y(x) = x^2 \frac{dy}{dx}
$$

**Step 3: Separate variables and integrate.**  
For $x > 0$ (and $y(x) \neq 0$; note $y(x) = 0$ is the trivial solution, which corresponds to $c = 0$ below):

$$
\frac{dy}{y} = \frac{1 - 3x}{x^2}\,dx = \left(\frac{1}{x^2} - \frac{3}{x}\right)dx
$$

Integrate both sides:

$$
\ln|y| = -\frac{1}{x} - 3\ln x + C_1
$$

Exponentiating both sides:

$$
y(x) = \frac{c}{x^3} e^{-1/x}, \quad x > 0
$$

where $c$ is an arbitrary constant.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Orthogonal trajectory (Cartesian) | Replace $\dfrac{dy}{dx}$ with $-\dfrac{dx}{dy}$ in the family's DE | Smooth curves with $m_1 m_2 = -1$ |
| Orthogonal trajectory (Polar) | Replace $\dfrac{dr}{d\theta}$ with $-r^2 \dfrac{d\theta}{dr}$ in the family's DE | Polar form $F(r, \theta, c) = 0$ |
| Self-orthogonal family | DE is unchanged when $\dfrac{dy}{dx} \to -\dfrac{dx}{dy}$ | Each member cuts every other at $90^\circ$ |
| Product differential | $x\,dy + y\,dx = d(xy)$ | All $x, y$ |
| Quotient differentials | $\dfrac{x\,dy - y\,dx}{x^2} = d\!\left(\dfrac{y}{x}\right)$, $\quad \dfrac{y\,dx - x\,dy}{y^2} = d\!\left(\dfrac{x}{y}\right)$ | $x \neq 0$ and $y \neq 0$ respectively |
| Log product / sum | $\dfrac{x\,dy + y\,dx}{xy} = d(\ln(xy))$, $\quad \dfrac{dx + dy}{x + y} = d(\ln(x + y))$ | $xy > 0$, $x + y > 0$ |
| Log quotient | $\dfrac{x\,dy - y\,dx}{xy} = d\!\left(\ln\dfrac{y}{x}\right)$, $\quad \dfrac{y\,dx - x\,dy}{xy} = d\!\left(\ln\dfrac{x}{y}\right)$ | $\dfrac{y}{x} > 0$, $\dfrac{x}{y} > 0$ |
| Inverse tangent | $\dfrac{x\,dy - y\,dx}{x^2 + y^2} = d\!\left(\tan^{-1}\dfrac{y}{x}\right)$, $\quad \dfrac{y\,dx - x\,dy}{x^2 + y^2} = d\!\left(\tan^{-1}\dfrac{x}{y}\right)$ | $x \neq 0$, $y \neq 0$ respectively |
| Radial log | $\dfrac{x\,dx + y\,dy}{x^2 + y^2} = d\!\left(\ln\sqrt{x^2 + y^2}\right)$ | $(x, y) \neq (0, 0)$ |
| Reciprocal product | $\dfrac{x\,dy + y\,dx}{x^2 y^2} = d\!\left(-\dfrac{1}{xy}\right)$ | $x \neq 0,\; y \neq 0$ |
| Exponential quotient | $\dfrac{y e^x\,dx - e^x\,dy}{y^2} = d\!\left(\dfrac{e^x}{y}\right)$ | $y \neq 0$ |

---

## Common Mistakes and JEE Traps

- **Trap 1: Forgetting to eliminate the parameter $c$ before substituting $-\frac{dx}{dy}$.**  
  - *Wrong:* Replacing $\frac{dy}{dx}$ with $-\frac{dx}{dy}$ while $c$ is still present in the equation.  
  - *Right:* Always eliminate $c$ completely using the original equation and its derivative first, so the DE depends only on $x, y, \frac{dy}{dx}$.

- **Trap 2: Confusing the signs in $\frac{x\,dy - y\,dx}{x^2 + y^2}$ vs $\frac{y\,dx - x\,dy}{x^2 + y^2}$.**  
  - *Wrong:* Writing $\frac{y\,dx - x\,dy}{x^2 + y^2} = d\left(\tan^{-1}\frac{y}{x}\right)$.  
  - *Right:* Remember the quotient rule numerator has $x\,dy - y\,dx$ when $y$ is in the numerator ($\frac{y}{x}$), so $\frac{x\,dy - y\,dx}{x^2 + y^2} = d\left(\tan^{-1}\frac{y}{x}\right)$, whereas $\frac{y\,dx - x\,dy}{x^2 + y^2} = d\left(\tan^{-1}\frac{x}{y}\right)$.

- **Trap 3: Missing the sign in $d\left(-\frac{1}{xy}\right)$.**  
  - *Wrong:* Writing $\frac{x\,dy + y\,dx}{x^2 y^2} = d\left(\frac{1}{xy}\right)$.  
  - *Right:* Since $\frac{d}{d(xy)}\left(\frac{1}{xy}\right) = -\frac{1}{(xy)^2}$, you need a minus sign: $\frac{x\,dy + y\,dx}{x^2 y^2} = d\left(-\frac{1}{xy}\right)$.

- **Trap 4: Checking only critical points and forgetting endpoints for global extrema.**  
  - *Wrong:* Reporting the local maximum $\frac{139}{27}$ as the global maximum on $[1]$ in Example 5.  
  - *Right:* Always compare function values at all interior critical points **and** at the interval endpoints ($x = 0$ and $x = 2$, where $f(2) = 7$).

---

## Quick Check (Try It Yourself)

1. What is the differential equation of the orthogonal trajectories of the family of curves $y = c x^3$?

<details>
<summary>Show Answer & Explanation</summary>

Differentiating $y = c x^3$ gives $\frac{dy}{dx} = 3cx^2$. Since $c = \frac{y}{x^3}$, eliminating $c$ yields:

$$\frac{dy}{dx} = \frac{3y}{x}$$

Replacing $\frac{dy}{dx}$ with $-\frac{dx}{dy}$ gives:

$$-\frac{dx}{dy} = \frac{3y}{x} \implies \frac{dy}{dx} = -\frac{x}{3y}$$

(Integrating gives $x^2 + 3y^2 = k$, a family of ellipses.)

</details>

2. Identify the exact differential equal to $\frac{x\,dy - y\,dx}{x^2 + y^2} + \frac{x\,dx + y\,dy}{x^2 + y^2} = 0$ and write its general solution.

<details>
<summary>Show Answer & Explanation</summary>

Using the exact differentials $d\left(\tan^{-1}\frac{y}{x}\right) = \frac{x\,dy - y\,dx}{x^2 + y^2}$ and $d\left(\ln\sqrt{x^2 + y^2}\right) = \frac{x\,dx + y\,dy}{x^2 + y^2}$, the equation becomes:

$$d\left(\tan^{-1}\frac{y}{x}\right) + d\left(\ln\sqrt{x^2 + y^2}\right) = 0$$

Integrating directly gives:

$$\tan^{-1}\frac{y}{x} + \ln\sqrt{x^2 + y^2} = C$$

</details>

3. If a curve $y = f(x)$ satisfies $\frac{d^2y}{dx^2} = 6x - 4$ and has a local minimum value $5$ at $x = 1$, why can we set $\left.\frac{dy}{dx}\right|_{x=1} = 0$?

<details>
<summary>Show Answer & Explanation</summary>

Because $\frac{d^2y}{dx^2} = 6x - 4$ exists everywhere, $f'(x) = \frac{dy}{dx}$ is differentiable (and hence continuous) everywhere. By Fermat's theorem on stationary points, at any interior local extremum where the derivative exists, the first derivative must vanish, so $\left.\frac{dy}{dx}\right|_{x=1} = 0$.

</details>

