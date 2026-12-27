# Homogeneous and Reducible Homogeneous Differential Equations

## Introduction

Many first-order differential equations in calculus and physics cannot be solved by directly separating $x$ and $y$ as they stand. However, if an equation has a hidden **scaling symmetry** meaning the ratio $\frac{dy}{dx}$ depends only on the ratio $\frac{y}{x}$ a simple change of variables untangles $x$ and $y$ and makes the equation immediately separable. Even when constant terms break that symmetry, shifting the coordinate origin can restore it.

- **Why it matters for JEE:** Homogeneous equations and equations reducible to homogeneous form are among the most frequently tested first-order differential equation patterns in JEE Main and JEE Advanced, often disguised with trigonometric or exponential substitutions.
- **Intuition / Analogy:** Think of zooming in or out on a photograph from the origin. A homogeneous function scales predictably by a power of the zoom factor, so the slope at any point along a ray through the origin stays the same. For reducible equations, the lines simply intersect at some shifted point $(h, k)$ instead of $(0, 0)$ moving the origin to $(h, k)$ restores the ray symmetry.
- **Prerequisites:** Differentiation (product and chain rule), standard integration techniques (substitution and partial fractions), and variable separable differential equations.

---

## Homogeneous Functions and Degree of Homogeneity

A function $f(x, y)$ is called a **homogeneous function of degree $n$** if scaling both inputs by any positive constant $\lambda > 0$ multiplies the output by $\lambda^n$:

$$
f(\lambda x, \lambda y) = \lambda^n f(x, y), \quad \lambda > 0
$$

Here, the **degree of homogeneity** $n$ can be **any real number** (positive, negative, fractional, or zero).

### Intuition and Quick Check

1. Replace every $x$ with $\lambda x$ and every $y$ with $\lambda y$ (with $\lambda > 0$).
2. Factor out $\lambda$ completely from the entire expression.
3. If you get $\lambda^n$ multiplied by the exact original function $f(x, y)$ with no leftover $\lambda$ inside, the function is homogeneous of degree $n$.
4. If $\lambda$ remains trapped inside terms with different powers or inside non-ratio functions (like $\sin(\lambda^2 xy)$), the function is **not** homogeneous.

### Example 1: Finding the Degree of Homogeneity

Find the degree of homogeneity of each of the following functions:

1. $f(x, y) = x^2 + y^2$
2. $f(x, y) = \frac{x^{3/2} + y^{3/2}}{x + y}$
3. $f(x, y) = \sin\left(\frac{x}{y}\right)$

**Idea / Strategy:** Substitute $x \to \lambda x$ and $y \to \lambda y$ with $\lambda > 0$ and factor out the net power of $\lambda$.

**Step-by-step Solution:**

For **(1)** $f(x, y) = x^2 + y^2$:

$$
f(\lambda x, \lambda y) = (\lambda x)^2 + (\lambda y)^2 = \lambda^2 x^2 + \lambda^2 y^2 = \lambda^2(x^2 + y^2) = \lambda^2 f(x, y)
$$

Thus, the degree of homogeneity is $n = 2$.

For **(2)** $f(x, y) = \frac{x^{3/2} + y^{3/2}}{x + y}$ (defined for $x, y > 0$ and $x + y \neq 0$):

$$
f(\lambda x, \lambda y) = \frac{(\lambda x)^{3/2} + (\lambda y)^{3/2}}{\lambda x + \lambda y} = \frac{\lambda^{3/2}(x^{3/2} + y^{3/2})}{\lambda(x + y)} = \lambda^{3/2 - 1} \left(\frac{x^{3/2} + y^{3/2}}{x + y}\right) = \lambda^{1/2} f(x, y)
$$

Thus, the degree of homogeneity is $n = \frac{1}{2}$.

For **(3)** $f(x, y) = \sin\left(\frac{x}{y}\right)$ (defined for $y \neq 0$):

$$
f(\lambda x, \lambda y) = \sin\left(\frac{\lambda x}{\lambda y}\right) = \sin\left(\frac{x}{y}\right) = \lambda^0 f(x, y)
$$

Thus, the degree of homogeneity is $n = 0$.

### Example 2: Testing Whether a Function Is Homogeneous

Determine whether or not each of the following functions is homogeneous:

1. $f(x, y) = x^2 - xy$
2. $f(x, y) = \frac{xy}{x + y^2}$
3. $f(x, y) = \sin(xy)$

**Idea / Strategy:** Apply $f(\lambda x, \lambda y)$ for $\lambda > 0$ and check whether $\lambda$ cancels or factors out cleanly as a single power $\lambda^n$.

**Step-by-step Solution:**

For **(1)** $f(x, y) = x^2 - xy$:

$$
f(\lambda x, \lambda y) = (\lambda x)^2 - (\lambda x)(\lambda y) = \lambda^2 x^2 - \lambda^2 xy = \lambda^2(x^2 - xy) = \lambda^2 f(x, y)
$$

This is **homogeneous** of degree $n = 2$.

For **(2)** $f(x, y) = \frac{xy}{x + y^2}$:

$$
f(\lambda x, \lambda y) = \frac{(\lambda x)(\lambda y)}{\lambda x + (\lambda y)^2} = \frac{\lambda^2 xy}{\lambda x + \lambda^2 y^2} = \frac{\lambda xy}{x + \lambda y^2} \neq \lambda^n f(x, y)
$$

Because $\lambda$ remains inside the denominator $x + \lambda y^2$, this function is **not homogeneous**.

For **(3)** $f(x, y) = \sin(xy)$:

$$
f(\lambda x, \lambda y) = \sin\big((\lambda x)(\lambda y)\big) = \sin(\lambda^2 xy) \neq \lambda^n f(x, y)
$$

Because $\lambda^2$ is trapped inside the sine argument, this function is **not homogeneous**.

---

## Homogeneous First-Order Differential Equations

A first-order differential equation of the form

$$
\frac{dy}{dx} = \frac{f(x, y)}{g(x, y)}
$$

is called a **homogeneous differential equation** if $f(x, y)$ and $g(x, y)$ are homogeneous functions of $x$ and $y$ **of the exact same degree $n$** (with $g(x, y) \neq 0$).

### Step-by-Step Derivation of the $y = vx$ Method

Since $f(x, y)$ and $g(x, y)$ both have degree $n$, we can factor out $x^n$ (for $x \neq 0$):

$$
f(x, y) = x^n f_1\left(\frac{y}{x}\right) \quad \text{and} \quad g(x, y) = x^n g_1\left(\frac{y}{x}\right)
$$

Dividing them cancels $x^n$, showing that $\frac{dy}{dx}$ depends only on the ratio $\frac{y}{x}$:

$$
\frac{dy}{dx} = \frac{f_1\left(\frac{y}{x}\right)}{g_1\left(\frac{y}{x}\right)}
$$

Now substitute $y = vx$, where $v$ is a new dependent variable (a function of $x$). Differentiating with respect to $x$ using the product rule gives:

$$
\frac{dy}{dx} = v + x\frac{dv}{dx}
$$

Replacing $\frac{dy}{dx}$ and $\frac{y}{x} = v$ in the differential equation:

$$
v + x\frac{dv}{dx} = \frac{f_1(v)}{g_1(v)}
$$

Subtract $v$ from both sides:

$$
x\frac{dv}{dx} = \frac{f_1(v) - v g_1(v)}{g_1(v)}
$$

Separating the variables $v$ and $x$ (assuming $f_1(v) - v g_1(v) \neq 0$):

$$
\frac{g_1(v)}{f_1(v) - v g_1(v)}\,dv = \frac{dx}{x}
$$

Integrate both sides, and finally substitute $v = \frac{y}{x}$ back into the result.

### Alternative Substitutions: $x = vy$ and Polar Coordinates

Sometimes $y = vx$ leads to a messy integral, or the equation naturally features $\frac{x}{y}$ instead of $\frac{y}{x}$. You have two standard alternatives:

![Diagram showing a point in polar coordinates with radial distance r and angle theta](assets/polar-coordinates.webp)
*Figure: Polar coordinate representation relating Cartesian (x, y) to radial distance r and angle theta for polar differential substitutions.*

1. **Use $x = vy$:** Differentiate with respect to $y$ to get $\frac{dx}{dy} = v + y\frac{dv}{dy}$ (or in differential form, $dx = v\,dy + y\,dv$). This is ideal when the equation contains expressions like $e^{x/y}$ or $\sin(x/y)$.
2. **Use Polar Coordinates:** Substitute $x = r\cos\theta$ and $y = r\sin\theta$, which gives:

$$
x^2 + y^2 = r^2, \qquad x\,dx + y\,dy = r\,dr, \qquad x\,dy - y\,dx = r^2\,d\theta
$$

```mermaid
flowchart TD
    A["Check f(x,y) and g(x,y) have same degree n"] --> B{"Which ratio appears?"}
    B -->|"y/x or dy/dx form"| C["Substitute y = vx, dy/dx = v + x dv/dx"]
    B -->|"x/y or dx/dy form"| D["Substitute x = vy, dx = v dy + y dv"]
    B -->|"x^2 + y^2 and x dy - y dx"| E["Substitute x = r cos theta, y = r sin theta"]
    C --> F["Separate variables and integrate"]
    D --> F
    E --> F
    F --> G["Substitute original variables back"]
```

### Example 3: Solving a Homogeneous Equation Using $x = vy$

Solve the differential equation:

$$
\left(1 + 2e^{x/y}\right)dx + 2e^{x/y}\left(1 - \frac{x}{y}\right)dy = 0
$$

**Idea / Strategy:** The equation is homogeneous of degree $0$, and the exponent is $\frac{x}{y}$. Substituting $x = vy$ immediately simplifies $e^{x/y}$ to $e^v$.

**Step-by-step Solution:**

Substitute $x = vy$ (for $y \neq 0$). Taking differentials gives:

$$
dx = v\,dy + y\,dv
$$

Substitute $x = vy$ and $dx = v\,dy + y\,dv$ into the differential equation:

$$
\left(1 + 2e^v\right)(v\,dy + y\,dv) + 2e^v(1 - v)\,dy = 0
$$

Expand and group the $dy$ and $dv$ terms:

$$
\left(v + 2ve^v + 2e^v - 2ve^v\right)dy + y\left(1 + 2e^v\right)dv = 0
$$

$$
\left(v + 2e^v\right)dy + y\left(1 + 2e^v\right)dv = 0
$$

Separate the variables by dividing by $y(v + 2e^v)$ (checking $y \neq 0$ and $v + 2e^v \neq 0$):

$$
\frac{dy}{y} + \frac{1 + 2e^v}{v + 2e^v}\,dv = 0
$$

Notice that the numerator $1 + 2e^v$ is the exact derivative of the denominator $v + 2e^v$ with respect to $v$. Integrating both terms:

$$
\ln|y| + \ln|v + 2e^v| = \ln|c|
$$

Combine the logarithms:

$$
y(v + 2e^v) = c
$$

Replace $v = \frac{x}{y}$:

$$
y\left(\frac{x}{y} + 2e^{x/y}\right) = c \implies x + 2ye^{x/y} = c
$$

### Example 4: Reducing a Trigonometric Equation to Homogeneous Form

Find the solution of the differential equation:

$$
\frac{dy}{dx} = \frac{\sin y + x}{\sin 2y - x\cos y}
$$

**Idea / Strategy:** As written, $\sin y$ and $\sin 2y$ make the equation non-homogeneous in $(x, y)$. Use $\sin 2y = 2\sin y \cos y$ and notice that $\cos y\,\frac{dy}{dx}$ is the derivative of $\sin y$, so substituting $t = \sin y$ turns it into a homogeneous equation in $(x, t)$.

**Step-by-step Solution:**

Rewrite $\sin 2y = 2\sin y\cos y$ in the denominator:

$$
\frac{dy}{dx} = \frac{\sin y + x}{2\sin y\cos y - x\cos y} = \frac{\sin y + x}{\cos y(2\sin y - x)}
$$

Multiply both sides by $\cos y$ (assuming $\cos y \neq 0$):

$$
\cos y\,\frac{dy}{dx} = \frac{\sin y + x}{2\sin y - x}
$$

Substitute $t = \sin y$, so that $\frac{dt}{dx} = \cos y\,\frac{dy}{dx}$:

$$
\frac{dt}{dx} = \frac{t + x}{2t - x}
$$

This is now a homogeneous differential equation of degree $1$ in $t$ and $x$. Substitute $t = vx$, so $\frac{dt}{dx} = v + x\frac{dv}{dx}$:

$$
v + x\frac{dv}{dx} = \frac{vx + x}{2vx - x} = \frac{v + 1}{2v - 1}
$$

Isolate $x\frac{dv}{dx}$:

$$
x\frac{dv}{dx} = \frac{v + 1}{2v - 1} - v = \frac{v + 1 - 2v^2 + v}{2v - 1} = \frac{-2v^2 + 2v + 1}{2v - 1}
$$

Separate the variables:

$$
\frac{2v - 1}{-2v^2 + 2v + 1}\,dv = \frac{dx}{x}
$$

Rewrite the left side as:

$$
-\frac{2v - 1}{2v^2 - 2v - 1}\,dv = \frac{dx}{x}
$$

Observe that $\frac{d}{dv}(2v^2 - 2v - 1) = 4v - 2 = 2(2v - 1)$. Multiply and divide the left side by $2$ and integrate:

$$
-\frac{1}{2}\int \frac{4v - 2}{2v^2 - 2v - 1}\,dv = \int \frac{dx}{x}
$$

$$
-\frac{1}{2}\ln|2v^2 - 2v - 1| = \ln|x| + C_1
$$

Multiply by $-2$ and bring $\ln|x|$ to the left:

$$
\ln|2v^2 - 2v - 1| + 2\ln|x| = -2C_1 \implies \ln\left|x^2(2v^2 - 2v - 1)\right| = -2C_1
$$

Exponentiate both sides (letting $k = \pm e^{-2C_1}$):

$$
x^2(2v^2 - 2v - 1) = k
$$

Substitute $v = \frac{t}{x} = \frac{\sin y}{x}$ back:

$$
x^2\left(\frac{2\sin^2 y}{x^2} - \frac{2\sin y}{x} - 1\right) = k
$$

$$
2\sin^2 y - 2x\sin y - x^2 = k
$$

Divide by $2$ and rearrange (with $c = \frac{k}{2}$):

$$
\sin^2 y = x\sin y + \frac{x^2}{2} + c
$$

---

## Equations Reducible to Homogeneous Form

Consider a first-order differential equation with linear numerator and denominator:

![Diagram illustrating translation of coordinate axes to a shifted origin](content/jee/mathematics/area-under-curves/assets/axis-translation.webp)
*Figure: Shifting the coordinate origin to (h, k) removes the constant terms and turns the equation into a homogeneous form.*

$$
\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}, \quad \text{where } \frac{a_1}{a_2} \neq \frac{b_1}{b_2}
$$

Because of the constant terms $c_1$ and $c_2$, this equation is not homogeneous. Geometrically, the condition $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ guarantees that the two lines $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$ are **not parallel** and therefore intersect at a unique point $(h, k)$.

### Step-by-Step Derivation of the Origin-Shift Method

Shift the origin to the intersection point $(h, k)$ by substituting:

$$
x = u + h, \qquad y = v + k
$$

Since $h$ and $k$ are constants, $dx = du$ and $dy = dv$, so:

$$
\frac{dy}{dx} = \frac{dv}{du}
$$

Substituting into the differential equation gives:

$$
\frac{dv}{du} = \frac{a_1 u + b_1 v + (a_1 h + b_1 k + c_1)}{a_2 u + b_2 v + (a_2 h + b_2 k + c_2)}
$$

Choose $h$ and $k$ so that both constant brackets vanish simultaneously:

$$
a_1 h + b_1 k + c_1 = 0 \quad \text{and} \quad a_2 h + b_2 k + c_2 = 0
$$

With those constants eliminated, the equation becomes **homogeneous of degree $1$** in $u$ and $v$:

$$
\frac{dv}{du} = \frac{a_1 u + b_1 v}{a_2 u + b_2 v}
$$

Now solve it using the standard homogeneous substitution $v = ut$ (or equivalently $Y = VX$ if you denote the shifted variables by $X, Y$), separate $t$ and $u$, integrate, and finally substitute $u = x - h$ and $v = y - k$.

### Special Cases When Shifting Is Not Used

| Condition | Geometric Meaning | Method to Use Instead |
|---|---|---|
| $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \lambda$ | Lines are parallel (no unique intersection $(h, k)$) | Substitute $t = a_2 x + b_2 y$ directly to separate variables |
| $a_2 + b_1 = 0$ | Cross-terms form an exact differential | Cross-multiply and group $x\,dy + y\,dx = d(xy)$, then integrate term by term |

### Example 5: Shifting the Origin to Solve a Reducible Homogeneous Equation

Solve the differential equation:

$$
\frac{dy}{dx} = \frac{x + 2y + 3}{2x + 3y + 4}
$$

**Idea / Strategy:** Check $\frac{a_1}{a_2} = \frac{1}{2} \neq \frac{2}{3} = \frac{b_1}{b_2}$, so the lines intersect. Shift variables using $x = X + h$ and $y = Y + k$, eliminate the constants, and then apply $Y = VX$.

**Step-by-step Solution:**

Put $x = X + h$ and $y = Y + k$, so $\frac{dy}{dx} = \frac{dY}{dX}$:

$$
\frac{dY}{dX} = \frac{X + 2Y + (h + 2k + 3)}{2X + 3Y + (2h + 3k + 4)}
$$

Set both constant terms to zero:

$$
h + 2k + 3 = 0 \quad \text{and} \quad 2h + 3k + 4 = 0
$$

Multiply the first equation by $2$ to get $2h + 4k + 6 = 0$, and subtract the second equation:

$$
(2h + 4k + 6) - (2h + 3k + 4) = 0 \implies k + 2 = 0 \implies k = -2
$$

Substitute $k = -2$ back into $h + 2k + 3 = 0$:

$$
h + 2(-2) + 3 = 0 \implies h = 1
$$

The equation simplifies to the homogeneous form:

$$
\frac{dY}{dX} = \frac{X + 2Y}{2X + 3Y}
$$

Substitute $Y = VX$, so $\frac{dY}{dX} = V + X\frac{dV}{dX}$:

$$
V + X\frac{dV}{dX} = \frac{X + 2VX}{2X + 3VX} = \frac{1 + 2V}{2 + 3V}
$$

Subtract $V$ from both sides:

$$
X\frac{dV}{dX} = \frac{1 + 2V}{2 + 3V} - V = \frac{1 + 2V - 2V - 3V^2}{2 + 3V} = \frac{1 - 3V^2}{2 + 3V}
$$

Separate the variables:

$$
\frac{2 + 3V}{3V^2 - 1}\,dV = -\frac{dX}{X}
$$

Factor the denominator as $3V^2 - 1 = (\sqrt{3}V - 1)(\sqrt{3}V + 1)$ and decompose into partial fractions:

$$
\frac{2 + 3V}{3V^2 - 1} = \frac{2 + \sqrt{3}}{2(\sqrt{3}V - 1)} - \frac{2 - \sqrt{3}}{2(\sqrt{3}V + 1)}
$$

Integrate both sides:

$$
\int \left[\frac{2 + \sqrt{3}}{2(\sqrt{3}V - 1)} - \frac{2 - \sqrt{3}}{2(\sqrt{3}V + 1)}\right] dV = -\int \frac{dX}{X}
$$

$$
\frac{2 + \sqrt{3}}{2\sqrt{3}}\ln|\sqrt{3}V - 1| - \frac{2 - \sqrt{3}}{2\sqrt{3}}\ln|\sqrt{3}V + 1| = -\ln|X| + c
$$

Note that $\frac{2 + \sqrt{3}}{2\sqrt{3}} - \frac{2 - \sqrt{3}}{2\sqrt{3}} = 1$. Substituting $V = \frac{Y}{X}$ and combining $\ln|X|$ into the left-hand side:

$$
\frac{2 + \sqrt{3}}{2\sqrt{3}}\ln|\sqrt{3}Y - X| - \frac{2 - \sqrt{3}}{2\sqrt{3}}\ln|\sqrt{3}Y + X| = A
$$

where $A$ is an arbitrary constant, $X = x - 1$, and $Y = y + 2$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Homogeneous function | $f(\lambda x, \lambda y) = \lambda^n f(x, y)$ | $\lambda > 0$, $n \in \mathbb{R}$ |
| Homogeneous DE | $\frac{dy}{dx} = \frac{f(x, y)}{g(x, y)}$ | $f, g$ homogeneous of same degree $n$; $g(x, y) \neq 0$ |
| Standard substitution ($y/x$) | $y = vx$, $\frac{dy}{dx} = v + x\frac{dv}{dx}$ | $x \neq 0$; gives $\frac{g_1(v)}{f_1(v) - v g_1(v)}\,dv = \frac{dx}{x}$ |
| Alternate substitution ($x/y$) | $x = vy$, $dx = v\,dy + y\,dv$ | $y \neq 0$; best when $x/y$ appears |
| Polar substitution | $x = r\cos\theta$, $y = r\sin\theta$ | $x\,dx + y\,dy = r\,dr$, $x\,dy - y\,dx = r^2\,d\theta$ |
| Reducible to homogeneous DE | $x = u + h$, $y = v + k$ | $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$; $a_1 h + b_1 k + c_1 = 0$, $a_2 h + b_2 k + c_2 = 0$ |
| Parallel lines case | $t = a_2 x + b_2 y$ | $\frac{a_1}{a_2} = \frac{b_1}{b_2}$ |

---

## Common Mistakes and JEE Traps

| Mistake | Wrong Approach | Right Approach |
|---|---|---|
| **Forgetting $\frac{dy}{dx} = v + x\frac{dv}{dx}$** | Replacing $\frac{dy}{dx}$ with just $v$ or $x\frac{dv}{dx}$ when substituting $y = vx$. | Always apply the product rule: $y = vx \implies \frac{dy}{dx} = v + x\frac{dv}{dx}$. |
| **Assuming only integer degrees are homogeneous** | Claiming $\frac{x^{3/2} + y^{3/2}}{x + y}$ or $\sin(x/y)$ is not homogeneous. | Any real number $n$ (including $1/2$ and $0$) is a valid degree of homogeneity. |
| **Using origin shift when $\frac{a_1}{a_2} = \frac{b_1}{b_2}$** | Trying to solve $a_1 h + b_1 k + c_1 = 0$ and $a_2 h + b_2 k + c_2 = 0$ when the lines are parallel. | Check $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ first; if equal, substitute $t = a_2 x + b_2 y$ directly. |
| **Mixing $y = vx$ with $x = vy$ differentials** | Using $dx = v\,dy + y\,dv$ while still substituting $y = vx$. | Match the differential to the substitution: $y = vx \implies dy = v\,dx + x\,dv$; $x = vy \implies dx = v\,dy + y\,dv$. |

---

## Quick Check (Try It Yourself)

1. Find the degree of homogeneity of $f(x, y) = \frac{x^3 + y^3}{\sqrt{x} + \sqrt{y}}$ for $x, y > 0$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute $x \to \lambda x$ and $y \to \lambda y$ with $\lambda > 0$:

$$f(\lambda x, \lambda y) = \frac{(\lambda x)^3 + (\lambda y)^3}{\sqrt{\lambda x} + \sqrt{\lambda y}} = \frac{\lambda^3(x^3 + y^3)}{\lambda^{1/2}(\sqrt{x} + \sqrt{y})} = \lambda^{3 - 1/2} f(x, y) = \lambda^{5/2} f(x, y)$$

The degree of homogeneity is $n = \frac{5}{2}$.

</details>

2. Solve the homogeneous differential equation $\frac{dy}{dx} = \frac{y}{x} + \tan\left(\frac{y}{x}\right)$ for $x \neq 0$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute $y = vx$, so $\frac{dy}{dx} = v + x\frac{dv}{dx}$:

$$v + x\frac{dv}{dx} = v + \tan v \implies x\frac{dv}{dx} = \tan v$$

Separate variables (for $\tan v \neq 0$):

$$\cot v\,dv = \frac{dx}{x}$$

Integrate both sides:

$$\ln|\sin v| = \ln|x| + \ln|C| \implies \sin v = Cx$$

Substitute $v = \frac{y}{x}$ back:

$$\sin\left(\frac{y}{x}\right) = Cx$$

</details>

3. Find the origin shift $(h, k)$ needed to reduce $\frac{dy}{dx} = \frac{2x - y + 1}{x + 2y - 3}$ to homogeneous form, and write the resulting homogeneous equation in $u$ and $v$.

<details>
<summary>Show Answer & Explanation</summary>

Check $\frac{a_1}{a_2} = \frac{2}{1} \neq \frac{-1}{2} = \frac{b_1}{b_2}$, so the lines intersect.

Set $x = u + h$ and $y = v + k$ and solve the system:

$$2h - k + 1 = 0 \implies k = 2h + 1$$

Substitute into $h + 2k - 3 = 0$:

$$h + 2(2h + 1) - 3 = 0 \implies 5h - 1 = 0 \implies h = \frac{1}{5}, \quad k = 2\left(\frac{1}{5}\right) + 1 = \frac{7}{5}$$

So the shift is $(h, k) = \left(\frac{1}{5}, \frac{7}{5}\right)$, and the resulting homogeneous equation is:

$$\frac{dv}{du} = \frac{2u - v}{u + 2v}$$

</details>

