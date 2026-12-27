## Introduction

Differential equations are the language of change they relate a quantity to its rate of change. While some differential equations require advanced techniques, the most fundamental and widely tested class in JEE (Main + Advanced) is **first-order, first-degree differential equations** that can be **separated** into two independent integrals: one purely in $x$ and one purely in $y$.

Think of variable separation like sorting tangled cables: as long as $x$ and $y$ are mixed together in a single term, you cannot integrate them directly. Either you untangle them immediately by algebraic division, or you apply a clever **coordinate substitution** such as $x + y = t$, $xy = z$, or polar coordinates $(r, \theta)$ that makes the variables fall apart cleanly.

**Prerequisites:**
- Basic differentiation and product/quotient rules
- Standard indefinite integration formulas (including $\int \frac{dx}{x}$, $\int \frac{dx}{1+x^2}$, and trigonometric half-angle identities)
- Basic algebra of logarithms and exponentials

```mermaid
flowchart TD
    A["First-Order Differential Equation"] --> B{"Can x and y be separated directly?"}
    B -- "Yes" --> C["Write A(x)dx + B(y)dy = 0 and integrate"]
    B -- "No" --> D{"What structure links x and y?"}
    D -- "Linear combination: ax + by + c" --> E["Substitute ax + by + c = t"]
    D -- "Form: y f(xy) dx + x g(xy) dy = 0" --> F["Substitute xy = z"]
    D -- "Combinations: x^2 ± y^2, x dx ± y dy, x dy - y dx" --> G["Use Polar / Sec-Tan Substitution"]
```

---

## 1. Separation of Variables

![Slope field and integral solution curves for the separable differential equation dy/dx = y](assets/slope-field-linear-de.webp)
*Figure: Slope field and family of solution curves for the separable differential equation y' = y, illustrating how an arbitrary constant selects a specific curve.*

### Concept and Formula

A first-order, first-degree differential equation is said to be **variable separable** if it can be rearranged into the form:

$$
A(x)\,dx + B(y)\,dy = 0
$$

where $A(x)$ is a function of $x$ alone and $B(y)$ is a function of $y$ alone.

### Step-by-Step Derivation

1. Start with the separated differential equation:

   

$$
A(x)\,dx + B(y)\,dy = 0
$$

2. Integrate each term with respect to its own variable:

   

$$
\int A(x)\,dx + \int B(y)\,dy = c
$$

   where $c$ is an arbitrary constant of integration.

3. **Critical Domain Check (Singular Solutions):** Whenever you divide both sides by an expression involving $y$ (say, $g(y)$) to separate variables, you implicitly assume $g(y) \neq 0$. You **must** check separately whether $g(y) = 0$ satisfies the original differential equation, as dividing by zero can silently lose a valid constant solution.

---

### Example 1: Direct Separation with Rational and Trigonometric Integrals (Easy)

Solve the differential equation:

$$
xy\frac{dy}{dx} = \frac{1 + y^2}{1 + x^2}(1 + x + x^2)
$$

**Idea / Strategy:** Split $\frac{1 + x + x^2}{1 + x^2}$ into $1 + \frac{x}{1 + x^2}$, then divide by $x(1 + y^2)$ to separate $x$ and $y$.

**Step 1: Rewrite the right-hand side**

Notice that $1 + x + x^2 = (1 + x^2) + x$, so:

$$
xy\frac{dy}{dx} = (1 + y^2)\left(1 + \frac{x}{1 + x^2}\right)
$$

**Step 2: Separate the variables**

Since $1 + y^2 > 0$ for all real $y$, dividing by $x(1 + y^2)$ (for $x \neq 0$) gives:

$$
\frac{y}{1 + y^2}\,dy = \left(\frac{1}{x} + \frac{1}{1 + x^2}\right)dx
$$

**Step 3: Integrate both sides**

$$
\int \frac{y}{1 + y^2}\,dy = \int \left(\frac{1}{x} + \frac{1}{1 + x^2}\right)dx
$$

For the left-hand side, let $u = 1 + y^2 \implies du = 2y\,dy$, so $\int \frac{y}{1+y^2}\,dy = \frac{1}{2}\ln(1 + y^2)$:

$$
\frac{1}{2}\ln(1 + y^2) = \ln|x| + \tan^{-1}x + \ln c
$$

**Step 4: Simplify the logarithmic form**

Rewrite $\frac{1}{2}\ln(1 + y^2) = \ln\sqrt{1 + y^2}$ and combine $\ln|x| + \ln c$:

$$
\ln\sqrt{1 + y^2} = \ln(c|x|) + \tan^{-1}x
$$

Exponentiating both sides yields:

$$
\sqrt{1 + y^2} = c x e^{\tan^{-1}x}
$$

---

### Example 2: Recovering a Lost Solution When Dividing by $y$ (Medium)

Solve the differential equation:

$$
(x^3 - y^2 x^3)\frac{dy}{dx} + y^3 + x^2 y^3 = 0
$$

**Idea / Strategy:** Factor out $x^3$ and $y^3$ first. Check $y = 0$ before dividing by $x^3 y^3$.

**Step 1: Factor the coefficients**

$$
x^3(1 - y^2)\frac{dy}{dx} + y^3(1 + x^2) = 0
$$

**Step 2: Check boundary / zero cases**

- **Case I ($y = 0$):** Substituting $y = 0$ (and $\frac{dy}{dx} = 0$) into the original equation gives $0 + 0 = 0$. Therefore, $y = 0$ is a valid solution.

**Step 3: Separate variables for $y \neq 0$ (and $x \neq 0$)**

- **Case II ($y \neq 0$):** Divide both sides by $x^3 y^3$:

$$
\frac{1 - y^2}{y^3}\,dy + \frac{1 + x^2}{x^3}\,dx = 0
$$

Split each fraction term-by-term and integrate:

$$
\int \left(\frac{1}{y^3} - \frac{1}{y}\right)dy + \int \left(\frac{1}{x^3} + \frac{1}{x}\right)dx = 0
$$

**Step 4: Evaluate the integrals**

$$
-\frac{1}{2y^2} - \ln|y| - \frac{1}{2x^2} + \ln|x| = c
$$

Rearrange the logarithmic and algebraic terms:

$$
\ln\left|\frac{x}{y}\right| = \frac{1}{2}\left(\frac{1}{y^2} + \frac{1}{x^2}\right) + c
$$

**Final Answer:** $y = 0$ or $\ln\left|\frac{x}{y}\right| = \frac{1}{2}\left(\frac{1}{y^2} + \frac{1}{x^2}\right) + c$.

---

### Example 3: Fractional Exponent and Case Analysis (Medium)

Solve the differential equation:

$$
\frac{dy}{dx} = (x - 3)(y + 1)^{2/3}
$$

**Idea / Strategy:** Check if $y + 1 = 0$ is a solution before dividing by $(y + 1)^{2/3}$.

**Step 1: Handle the zero-factor case**

- **Case I ($y = -1$):** When $y = -1$, $\frac{dy}{dx} = 0$ and the right-hand side is $(x - 3)(0)^{2/3} = 0$. Thus, $y = -1$ is one solution of the differential equation.

**Step 2: Separate variables for $y \neq -1$**

- **Case II ($y \neq -1$):** Divide both sides by $(y + 1)^{2/3}$ and multiply by $dx$:

$$
\int \frac{dy}{(y + 1)^{2/3}} = \int (x - 3)\,dx
$$

**Step 3: Integrate and solve for $y$**

$$
3(y + 1)^{1/3} = \frac{1}{2}(x - 3)^2 + C
$$

Divide by $3$ and set $C_0 = \frac{C}{3}$:

$$
(y + 1)^{1/3} = \frac{1}{6}(x - 3)^2 + C_0
$$

Cube both sides:

$$
y + 1 = \left(\frac{(x - 3)^2}{6} + C_0\right)^3 \implies y = \left(\frac{(x - 3)^2}{6} + C_0\right)^3 - 1
$$

**Final Answer:** $y = -1$ or $y = \left(\frac{(x - 3)^2}{6} + C_0\right)^3 - 1$.

---

## 2. Reducible Form: Linear Substitution ($x + y = t$)

### Concept and Formula

When a differential equation has the form $\frac{dy}{dx} = f(x + y)$ (or more generally $f(ax + by + c)$), $x$ and $y$ are trapped inside $f$ and cannot be separated directly. Substituting:

$$
t = x + y
$$

replaces the dependent variable $y$ with $t$, turning the equation into a separable one in $t$ and $x$.

### Step-by-Step Derivation

1. Let $x + y = t$.
2. Differentiate both sides with respect to $x$:

   

$$
1 + \frac{dy}{dx} = \frac{dt}{dx} \implies \frac{dy}{dx} = \frac{dt}{dx} - 1
$$

3. Substitute into $\frac{dy}{dx} = f(x + y)$:

   

$$
\frac{dt}{dx} - 1 = f(t) \implies \frac{dt}{dx} = 1 + f(t)
$$

4. Separate variables (assuming $1 + f(t) \neq 0$):

   

$$
\int \frac{dt}{1 + f(t)} = \int dx
$$

---

### Example 4: Trigonometric Linear Substitution (Medium to JEE Level)

Solve the differential equation:

$$
\frac{dy}{dx} = \cos(x + y) - \sin(x + y)
$$

**Idea / Strategy:** Substitute $x + y = t$ to eliminate the coupled argument, then use half-angle identities $\cos t = 2\cos^2\frac{t}{2} - 1$ and $\sin t = 2\sin\frac{t}{2}\cos\frac{t}{2}$ to integrate.

**Step 1: Apply the linear substitution**

Let $x + y = t$. Differentiating with respect to $x$ gives $\frac{dy}{dx} = \frac{dt}{dx} - 1$. Substituting into the equation:

$$
\frac{dt}{dx} - 1 = \cos t - \sin t \implies \frac{dt}{dx} = 1 + \cos t - \sin t
$$

**Step 2: Separate variables**

$$
\int \frac{dt}{1 + \cos t - \sin t} = \int dx
$$

**Step 3: Use half-angle identities**

Replace $1 + \cos t = 2\cos^2\frac{t}{2}$ and $\sin t = 2\sin\frac{t}{2}\cos\frac{t}{2}$:

$$
\int \frac{dt}{2\cos^2\frac{t}{2} - 2\sin\frac{t}{2}\cos\frac{t}{2}} = \int dx
$$

Divide numerator and denominator by $\cos^2\frac{t}{2}$ (noting $\cos\frac{t}{2} \neq 0$):

$$
\int \frac{\sec^2\frac{t}{2}\,dt}{2\left(1 - \tan\frac{t}{2}\right)} = \int dx
$$

**Step 4: Integrate using $u$-substitution**

Let $u = 1 - \tan\frac{t}{2}$. Then $du = -\frac{1}{2}\sec^2\frac{t}{2}\,dt$, so the left-hand side becomes $\int \frac{-du}{u} = -\ln|u|$:

$$
-\ln\left|1 - \tan\frac{t}{2}\right| = x + c
$$

**Step 5: Substitute back $t = x + y$**

$$
-\ln\left|1 - \tan\left(\frac{x + y}{2}\right)\right| = x + c
$$

*(Domain note: valid where $1 - \tan\left(\frac{x+y}{2}\right) \neq 0$ and $\cos\left(\frac{x+y}{2}\right) \neq 0$.)*

---

### Example 5: Shifted Linear Substitution $t = x + y + 1$ (Easy)

Solve the differential equation:

$$
y' = (x + y + 1)^2
$$

**Idea / Strategy:** Include the constant $+1$ inside the substitution $t = x + y + 1$ so the right-hand side becomes simply $t^2$.

**Step 1: Substitute $t = x + y + 1$**

Differentiating with respect to $x$:

$$
\frac{dt}{dx} = 1 + \frac{dy}{dx} \implies \frac{dy}{dx} = \frac{dt}{dx} - 1
$$

Substituting into $y' = (x + y + 1)^2$:

$$
\frac{dt}{dx} - 1 = t^2 \implies \frac{dt}{dx} = t^2 + 1
$$

**Step 2: Separate variables and integrate**

$$
\int \frac{dt}{1 + t^2} = \int dx
$$

$$
\tan^{-1} t = x + C \implies t = \tan(x + C)
$$

**Step 3: Back-substitute $t = x + y + 1$**

$$
x + y + 1 = \tan(x + C) \implies y = \tan(x + C) - x - 1
$$

---

## 3. Reducible Form: $y\,f(xy)\,dx + x\,g(xy)\,dy = 0$

### Concept and Formula

When $x$ and $y$ appear together inside functions as the product $xy$, and $dx$ is multiplied by $y$ while $dy$ is multiplied by $x$:

$$
y\,f(xy)\,dx + x\,g(xy)\,dy = 0
$$

the substitution $xy = z$ (or $xy = v$) reduces the equation to variable separable form:

$$
\frac{dx}{x} + \frac{g(z)\,dz}{z(f(z) - g(z))} = 0
$$

### Step-by-Step Derivation

1. Let $xy = z$, so $y = \frac{z}{x}$ (for $x \neq 0$).
2. Differentiate $y = \frac{z}{x}$ using the quotient rule:

   

$$
dy = \frac{x\,dz - z\,dx}{x^2}
$$

3. Substitute $y = \frac{z}{x}$, $xy = z$, and $dy = \frac{x\,dz - z\,dx}{x^2}$ into the original equation:

   

$$
\frac{z}{x}f(z)\,dx + x\,g(z)\left(\frac{x\,dz - z\,dx}{x^2}\right) = 0
$$

4. Simplify the second term and factor out $dx$ and $dz$:

   

$$
\frac{z}{x}\left(f(z) - g(z)\right)dx + g(z)\,dz = 0
$$

5. Divide through by $z(f(z) - g(z))$ (assuming $z \neq 0$ and $f(z) \neq g(z)$):

   

$$
\frac{1}{x}\,dx + \frac{g(z)\,dz}{z\left(f(z) - g(z)\right)} = 0
$$

   The variables $x$ and $z$ are now completely separated.

---

### Example 6: Solving via $xy = v$ Substitution (JEE Level)

Solve the differential equation:

$$
y(xy + 1)\,dx + x(1 + xy + x^2 y^2)\,dy = 0
$$

**Idea / Strategy:** Recognize the exact pattern $y\,f(xy)\,dx + x\,g(xy)\,dy = 0$ with $f(v) = v + 1$ and $g(v) = 1 + v + v^2$. Substitute $xy = v$.

**Step 1: Apply the substitution $xy = v$**

Let $xy = v$, so $y = \frac{v}{x}$ and:

$$
dy = \frac{x\,dv - v\,dx}{x^2}
$$

Substitute into the differential equation:

$$
\frac{v}{x}(v + 1)\,dx + x(1 + v + v^2)\left(\frac{x\,dv - v\,dx}{x^2}\right) = 0
$$

**Step 2: Simplify and collect $dx$ and $dv$**

Multiply through by $x$:

$$
v(v + 1)\,dx + (1 + v + v^2)(x\,dv - v\,dx) = 0
$$

Expand the $dx$ coefficient:

$$
\left[(v^2 + v) - v(1 + v + v^2)\right]dx + x(1 + v + v^2)\,dv = 0
$$

$$
\left(v^2 + v - v - v^2 - v^3\right)dx + x(1 + v + v^2)\,dv = 0
$$

$$
-v^3\,dx + x(1 + v + v^2)\,dv = 0 \implies v^3\,dx - x(1 + v + v^2)\,dv = 0
$$

**Step 3: Separate variables and integrate**

For $x \neq 0$ and $v \neq 0$, divide by $x v^3$:

$$
\int \frac{dx}{x} - \int \left(\frac{1}{v^3} + \frac{1}{v^2} + \frac{1}{v}\right)dv = 0
$$

$$
\ln|x| - \left(-\frac{1}{2v^2} - \frac{1}{v} + \ln|v|\right) = c
$$

$$
\ln|x| + \frac{1}{2v^2} + \frac{1}{v} - \ln|v| = c
$$

**Step 4: Simplify and back-substitute $v = xy$**

Combine the logarithms: $\ln|x| - \ln|v| = -\ln\left|\frac{v}{x}\right|$. Multiply the entire equation by $-2v^2$:

$$
2v^2 \ln\left|\frac{v}{x}\right| - 2v - 1 = -2cv^2
$$

Since $\frac{v}{x} = y$, substitute $v = xy$ and let $K = -2c$:

$$
2x^2 y^2 \ln|y| - 2xy - 1 = K x^2 y^2
$$

*(Note: $x = 0$ and $y = 0$ also satisfy the original equation trivially.)*

---

## 4. Transformation to Polar Coordinates

![Diagram showing a point in polar coordinates (r, theta) and its relationship to Cartesian coordinates (x, y)](assets/polar-coordinates.webp)
*Figure: Polar coordinate representation relating Cartesian coordinates (x, y) to radial distance r and angle theta.*

### Concept and Formula

When a differential equation contains symmetric expressions such as $x^2 + y^2$, $x\,dx + y\,dy$, and $x\,dy - y\,dx$ (or their hyperbolic counterparts $x^2 - y^2$ and $x\,dx - y\,dy$), Cartesian coordinates keep $x$ and $y$ coupled. Converting to $(r, \theta)$ collapses these expressions into single-variable differentials.

| Substitution | Quadratic Identity | Radial Differential | Angular Differential |
| :--- | :--- | :--- | :--- |
| $x = r\cos\theta,\; y = r\sin\theta$ | $x^2 + y^2 = r^2$ | $x\,dx + y\,dy = r\,dr$ | $x\,dy - y\,dx = r^2\,d\theta$ |
| $x = r\sec\theta,\; y = r\tan\theta$ | $x^2 - y^2 = r^2$ | $x\,dx - y\,dy = r\,dr$ | $x\,dy - y\,dx = r^2\sec\theta\,d\theta$ |

### Step-by-Step Derivation

**1. Polar Coordinates ($x = r\cos\theta,\; y = r\sin\theta$):**
- Squaring and adding: $x^2 + y^2 = r^2(\cos^2\theta + \sin^2\theta) = r^2$.
- Differentiating $x^2 + y^2 = r^2$: $2x\,dx + 2y\,dy = 2r\,dr \implies x\,dx + y\,dy = r\,dr$.
- Computing differentials: $dx = \cos\theta\,dr - r\sin\theta\,d\theta$ and $dy = \sin\theta\,dr + r\cos\theta\,d\theta$. Thus:

  

$$
x\,dy - y\,dx = r\cos\theta(\sin\theta\,dr + r\cos\theta\,d\theta) - r\sin\theta(\cos\theta\,dr - r\sin\theta\,d\theta) = r^2(\cos^2\theta + \sin^2\theta)\,d\theta = r^2\,d\theta
$$

**2. Secant-Tangent Substitution ($x = r\sec\theta,\; y = r\tan\theta$):**
- Squaring and subtracting: $x^2 - y^2 = r^2(\sec^2\theta - \tan^2\theta) = r^2$.
- Differentiating $x^2 - y^2 = r^2$: $2x\,dx - 2y\,dy = 2r\,dr \implies x\,dx - y\,dy = r\,dr$.
- Computing differentials: $dx = \sec\theta\,dr + r\sec\theta\tan\theta\,d\theta$ and $dy = \tan\theta\,dr + r\sec^2\theta\,d\theta$. Thus:

  

$$
x\,dy - y\,dx = r^2(\sec^3\theta - \sec\theta\tan^2\theta)\,d\theta = r^2\sec\theta(\sec^2\theta - \tan^2\theta)\,d\theta = r^2\sec\theta\,d\theta
$$

---

### Example 7: Polar Coordinate Transformation (JEE Level)

Solve the differential equation:

$$
\frac{x + y\frac{dy}{dx}}{y - x\frac{dy}{dx}} = \frac{(x^2 + y^2)^2}{x^2}
$$

**Idea / Strategy:** Multiply the numerator and denominator on the left by $dx$ to reveal $x\,dx + y\,dy$ and $y\,dx - x\,dy$, then switch to polar coordinates $x = r\cos\theta$, $y = r\sin\theta$.

**Step 1: Rewrite in differential form**

$$
\frac{x\,dx + y\,dy}{y\,dx - x\,dy} = \frac{(x^2 + y^2)^2}{x^2}
$$

**Step 2: Apply polar substitution**

Let $x = r\cos\theta$ and $y = r\sin\theta$. Then:
- $x^2 + y^2 = r^2$
- $x\,dx + y\,dy = r\,dr$
- $y\,dx - x\,dy = -(x\,dy - y\,dx) = -r^2\,d\theta$

Substitute these into the equation (assuming $r \neq 0$ and $\cos\theta \neq 0$):

$$
\frac{r\,dr}{-r^2\,d\theta} = \frac{(r^2)^2}{r^2\cos^2\theta} = \frac{r^2}{\cos^2\theta}
$$

**Step 3: Separate $r$ and $\theta$**

$$
\frac{dr}{-r\,d\theta} = r^2\sec^2\theta \implies \frac{dr}{r^3} = -\sec^2\theta\,d\theta
$$

**Step 4: Integrate both sides**

$$
\int r^{-3}\,dr = -\int \sec^2\theta\,d\theta
$$

$$
-\frac{1}{2r^2} = -\tan\theta + c
$$

**Step 5: Convert back to Cartesian coordinates**

Using $r^2 = x^2 + y^2$ and $\tan\theta = \frac{y}{x}$, and setting $K = -c$:

$$
\frac{1}{2(x^2 + y^2)} = \frac{y}{x} + K
$$

---

## Quick Formula Summary

| Concept | Formula / Substitution | Condition / Domain |
| :--- | :--- | :--- |
| Separation of Variables | $A(x)\,dx + B(y)\,dy = 0 \implies \int A(x)\,dx + \int B(y)\,dy = c$ | Check zeros of any divisor in $y$ separately |
| Linear Substitution | $x + y = t \implies \frac{dy}{dx} = \frac{dt}{dx} - 1$ | Used when $\frac{dy}{dx} = f(x + y)$ |
| Product Form Substitution | $y\,f(xy)\,dx + x\,g(xy)\,dy = 0$, put $xy = z \implies \frac{dx}{x} + \frac{g(z)\,dz}{z(f(z) - g(z))} = 0$ | $x \neq 0$, $z \neq 0$, $f(z) \neq g(z)$ |
| Polar Substitution | $x = r\cos\theta,\; y = r\sin\theta \implies x\,dx + y\,dy = r\,dr,\; x\,dy - y\,dx = r^2\,d\theta$ | $x^2 + y^2 = r^2$ |
| Sec-Tan Substitution | $x = r\sec\theta,\; y = r\tan\theta \implies x\,dx - y\,dy = r\,dr,\; x\,dy - y\,dx = r^2\sec\theta\,d\theta$ | $x^2 - y^2 = r^2$, $\cos\theta \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to check the zero-divisor case:**
   - **Wrong:** Dividing $\frac{dy}{dx} = (x - 3)(y + 1)^{2/3}$ by $(y + 1)^{2/3}$ and reporting only $y = \left(\frac{(x-3)^2}{6} + C_0\right)^3 - 1$.
   - **Right:** Always test $y + 1 = 0$ first; $y = -1$ is a valid singular solution that cannot be obtained by choosing any finite value of $C_0$.

2. **Sign error in $y\,dx - x\,dy$ during polar substitution:**
   - **Wrong:** Writing $y\,dx - x\,dy = r^2\,d\theta$.
   - **Right:** $x\,dy - y\,dx = r^2\,d\theta$, so $y\,dx - x\,dy = -r^2\,d\theta$. Missing this minus sign flips the sign of $\tan\theta$ in the final answer.

3. **Using the wrong differential in $xy = z$:**
   - **Wrong:** Replacing $dy$ with $dz$ or forgetting the $x^2$ denominator.
   - **Right:** Since $y = \frac{z}{x}$, the quotient rule gives $dy = \frac{x\,dz - z\,dx}{x^2}$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the general solution of $\frac{dy}{dx} = e^{x - y} + x^2 e^{-y}$.

<details>
<summary>Show Answer & Explanation</summary>

Factor out $e^{-y}$ on the right-hand side:

$$\frac{dy}{dx} = e^{-y}(e^x + x^2)$$

Since $e^y > 0$ for all real $y$, multiply by $e^y\,dx$ to separate variables:

$$\int e^y\,dy = \int (e^x + x^2)\,dx$$

$$e^y = e^x + \frac{x^3}{3} + c$$

</details>

**Question 2:** Solve $\frac{dy}{dx} = \sin(x + y) + \cos(x + y)$.

<details>
<summary>Show Answer & Explanation</summary>

Let $x + y = t$, so $\frac{dy}{dx} = \frac{dt}{dx} - 1$:

$$\frac{dt}{dx} - 1 = \sin t + \cos t \implies \frac{dt}{1 + \cos t + \sin t} = dx$$

Using $1 + \cos t = 2\cos^2\frac{t}{2}$ and $\sin t = 2\sin\frac{t}{2}\cos\frac{t}{2}$:

$$\int \frac{\sec^2\frac{t}{2}\,dt}{2\left(1 + \tan\frac{t}{2}\right)} = \int dx$$

$$\ln\left|1 + \tan\left(\frac{x + y}{2}\right)\right| = x + c$$

</details>

**Question 3:** Identify which substitution separates the variables in $(x\,dx - y\,dy) = \sqrt{x^2 - y^2}(x\,dy - y\,dx)$ and write the separated equation in $(r, \theta)$.

<details>
<summary>Show Answer & Explanation</summary>

Because the equation contains $x^2 - y^2$, $x\,dx - y\,dy$, and $x\,dy - y\,dx$, use $x = r\sec\theta$ and $y = r\tan\theta$.

Then $x^2 - y^2 = r^2$, $x\,dx - y\,dy = r\,dr$, and $x\,dy - y\,dx = r^2\sec\theta\,d\theta$:

$$r\,dr = r \cdot r^2\sec\theta\,d\theta \implies \frac{dr}{r^2} = \sec\theta\,d\theta$$

*(for $r > 0$).*

</details>

