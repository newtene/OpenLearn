# Implicit Functions, Infinite Series, and Homogeneous Equations

## Introduction

Until now, most functions you have differentiated were written in **explicit form** $y = f(x)$, where $y$ sits alone on the left-hand side and every $x$ sits on the right. Real-world geometry and JEE calculus problems rarely hand you equations that neatly. Curves like $x^3 + 8xy + y^3 = 64$, nested infinite expressions like $y = (\sin x)^{(\sin x)^{\dots \infty}}$, and second-degree equations like $ax^2 + 2hxy + by^2 = 0$ lock $x$ and $y$ together in ways where isolating $y$ first is either painful or impossible.

Think of an **explicit function** as a recipe where the output $y$ is already plated for you, whereas an **implicit equation** $\phi(x, y) = 0$ is a balance scale: $x$ and $y$ are mixed on both pans, and whenever $x$ nudges by a tiny amount $dx$, $y$ must shift by $dy$ to keep the scale balanced at zero. By differentiating every term on both sides with respect to $x$ and remembering that $y$ depends on $x$, you can solve directly for the slope $\frac{dy}{dx}$ without ever untangling $y$ algebraically.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Standard derivatives of algebraic, trigonometric, exponential, and logarithmic functions
- The **Product Rule** and **Chain Rule**
- **Logarithmic differentiation** (taking $\ln$ on both sides when a variable appears in an exponent)

```mermaid
flowchart TD
    A["Equation relating x and y"] --> B{"Is it an infinite repeating expression?"}
    B -- "Yes" --> C["Substitute y for the repeating tail to get a finite equation"]
    C --> D["Apply ln or square both sides, then differentiate implicitly"]
    B -- "No" --> E{"Is every term of the same total degree (homogeneous)?"}
    E -- "Yes" --> F["Differentiate implicitly; slope simplifies to y / x"]
    E -- "No" --> G["Differentiate term-by-term w.r.t. x using Chain & Product Rules, then isolate dy/dx"]
```

---

## Derivative of Implicit Functions

An equation of the form $\phi(x, y) = 0$ defines $y$ **implicitly** as a function of $x$. To find $\frac{dy}{dx}$:

![Graph of an implicit circle equation split into explicit upper and lower branches](assets/implicit-circle.webp)
*Figure: An implicit equation can represent a curve whose local branches behave as explicit functions with matching slopes at every point.*

1. **Differentiate each term** on both sides of the equation with respect to $x$, treating $y$ as a differentiable function of $x$. By the Chain Rule, whenever you differentiate a function of $y$, you multiply by $\frac{dy}{dx}$:
   

$$
\frac{d}{dx}[g(y)] = g'(y)\frac{dy}{dx}
$$

2. **Collect all terms** containing $\frac{dy}{dx}$ on one side of the equation and all remaining terms on the other side.
3. **Factor out $\frac{dy}{dx}$** and divide to isolate it.

### Explicit Curve Equivalence

In implicit differentiation, both $x$ and $y$ generally appear in the expression for $\frac{dy}{dx}$. Corresponding to every curve represented by an implicit equation $\phi(x, y) = 0$, there exist one or more explicit functions $y = f(x)$ representing branches of that curve. At any point $(x, y)$ on the curve (where the derivative exists), the value of $\frac{dy}{dx}$ remains **the same** whether you differentiate the equation **implicitly** or solve for $y$ first and differentiate **explicitly**.

---

### Example 1: Differentiating a Cubic Implicit Curve

If $x^3 + 8xy + y^3 = 64$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Every term is a polynomial in $x$ and $y$. Differentiate term-by-term with respect to $x$, applying the Product Rule to $8xy$ and the Chain Rule to $y^3$.

**Step 1: Differentiate both sides with respect to $x$.**

$$
\frac{d}{dx}(x^3) + \frac{d}{dx}(8xy) + \frac{d}{dx}(y^3) = \frac{d}{dx}(64)
$$

$$
3x^2 + 8\left(y \cdot \frac{d}{dx}(x) + x \cdot \frac{dy}{dx}\right) + 3y^2\frac{dy}{dx} = 0
$$

$$
3x^2 + 8y + 8x\frac{dy}{dx} + 3y^2\frac{dy}{dx} = 0
$$

**Step 2: Group $\frac{dy}{dx}$ terms on the left and move other terms to the right.**

$$
(8x + 3y^2)\frac{dy}{dx} = -(3x^2 + 8y)
$$

**Step 3: Isolate $\frac{dy}{dx}$ (checking the denominator).**

$$
\frac{dy}{dx} = -\frac{3x^2 + 8y}{8x + 3y^2}, \quad \text{provided } 8x + 3y^2 \neq 0
$$

---

### Example 2: Implicit Equation with Trigonometric and Product Terms

If $\sin^2 x + 2\cos y + xy = 0$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Differentiate term-by-term with respect to $x$. Apply the Chain Rule to $\sin^2 x$ and $2\cos y$, and the Product Rule to $xy$.

**Step 1: Differentiate each term with respect to $x$.**

$$
\frac{d}{dx}(\sin^2 x) + \frac{d}{dx}(2\cos y) + \frac{d}{dx}(xy) = 0
$$

$$
2\sin x \cos x - 2\sin y \frac{dy}{dx} + \left(y + x\frac{dy}{dx}\right) = 0
$$

**Step 2: Simplify using the double-angle identity $2\sin x \cos x = \sin 2x$.**

$$
\sin 2x + y + (x - 2\sin y)\frac{dy}{dx} = 0
$$

**Step 3: Isolate $\frac{dy}{dx}$.**

$$
(2\sin y - x)\frac{dy}{dx} = y + \sin 2x
$$

$$
\frac{dy}{dx} = \frac{y + \sin 2x}{2\sin y - x}, \quad \text{provided } 2\sin y \neq x
$$

---

### Example 3: Implicit Equation with Composite Angle $\cos(x + y)$

If $\cos(x + y) = y\sin x$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Treat $(x + y)$ as the inner function in $\cos(x + y)$ using the Chain Rule, and apply the Product Rule to $y\sin x$ on the right-hand side.

**Step 1: Differentiate both sides with respect to $x$.**

$$
-\sin(x + y)\frac{d}{dx}(x + y) = y\frac{d}{dx}(\sin x) + \sin x\frac{dy}{dx}
$$

$$
-\sin(x + y)\left(1 + \frac{dy}{dx}\right) = y\cos x + \sin x\frac{dy}{dx}
$$

**Step 2: Expand the left-hand side and collect $\frac{dy}{dx}$ terms.**

$$
-\sin(x + y) - \sin(x + y)\frac{dy}{dx} = y\cos x + \sin x\frac{dy}{dx}
$$

$$
-\sin(x + y) - y\cos x = \left[\sin(x + y) + \sin x\right]\frac{dy}{dx}
$$

**Step 3: Divide to solve for $\frac{dy}{dx}$.**

$$
\frac{dy}{dx} = -\frac{y\cos x + \sin(x + y)}{\sin(x + y) + \sin x}, \quad \text{provided } \sin(x + y) + \sin x \neq 0
$$

---

### Example 4: Proving an Explicit Derivative from an Implicit Radical Equation (JEE Level)

If $x\sqrt{1 + y} + y\sqrt{1 + x} = 0$, prove that $\frac{dy}{dx} = -\frac{1}{(1 + x)^2}$ in explicit form.

![Graph of the Folium of Descartes, a classic cubic implicit curve](assets/folium-of-descartes.webp)
*Figure: A cubic implicit curve such as the Folium of Descartes illustrates how x and y can be intertwined without a single simple explicit formula.*

**Idea / Strategy:** Differentiating directly with square roots creates a messy expression containing both $x$ and $y$. Instead, isolate one radical, square both sides to eliminate the roots, factor the resulting polynomial, and discard any extraneous branch that violates the original equation. Once $y$ is expressed explicitly in terms of $x$, differentiate directly.

**Step 1: Check the domain and isolate one term.**

For the square roots to be real, we require $x \ge -1$ and $y \ge -1$ (and for differentiability, $x > -1$, $y > -1$). Move the second term to the right-hand side:

$$
x\sqrt{1 + y} = -y\sqrt{1 + x}
$$

**Step 2: Square both sides and rearrange into a factored form.**

$$
x^2(1 + y) = y^2(1 + x)
$$

$$
x^2 + x^2 y = y^2 + xy^2
$$

$$
(x^2 - y^2) + xy(x - y) = 0
$$

$$
(x - y)(x + y) + xy(x - y) = 0
$$

$$
(x - y)(xy + x + y) = 0
$$

**Step 3: Test both factors against the original equation.**

- **Case 1 ($x - y = 0$, i.e., $y = x$):** Substituting $y = x$ into the original equation gives $2x\sqrt{1 + x} = 0$, which holds only at the single point $x = 0$ (and not for a curve). Thus $y = x$ is an extraneous branch introduced by squaring.
- **Case 2 ($xy + x + y = 0$):** Solving for $y$ explicitly in terms of $x$ (with $x \neq -1$):

$$
y(1 + x) = -x \implies y = -\frac{x}{1 + x}
$$

Rewrite the numerator as $-(x + 1) + 1$ to simplify differentiation:

$$
y = \frac{1}{1 + x} - 1
$$

**Step 4: Differentiate explicitly with respect to $x$.**

$$
\frac{dy}{dx} = \frac{d}{dx}\left[(1 + x)^{-1} - 1\right] = -\frac{1}{(1 + x)^2}
$$

Hence proved.

---

## Derivative of Infinite Series

An infinite nested expression such as an infinite exponential tower, an infinite nested radical, or an infinite power tower has a remarkable property: **removing the very first layer leaves the exact same infinite expression behind**.

If $y$ equals an infinite repeating expression, you can substitute $y$ back for the repeating tail. This collapses an infinite expression into a **finite implicit equation** in $x$ and $y$, which you then differentiate using standard implicit or logarithmic differentiation.

| Infinite Pattern | Finite Substitution | Next Algebraic Step |
| :--- | :--- | :--- |
| $y = f(x) + \frac{1}{f(x) + \dots}$ | $y = f(x) + \frac{1}{y}$ | Clear denominator or differentiate directly |
| $y = \sqrt{f(x) + \sqrt{f(x) + \dots \infty}}$ | $y = \sqrt{f(x) + y}$ | Square both sides: $y^2 = f(x) + y$ |
| $y = e^{f(x) + e^{f(x) + \dots \infty}}$ | $y = e^{f(x) + y}$ | Take $\ln$: $\ln y = f(x) + y$ |
| $y = [f(x)]^{[f(x)]^{\dots \infty}}$ | $y = [f(x)]^y$ | Take $\ln$: $\ln y = y\ln f(x)$ |

---

### Example 5: Infinite Exponential Sum

If $y = e^{x + e^{x + \dots \infty}}$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Notice that the entire exponent after $x +$ is identical to $y$ itself. Replace that infinite tail with $y$, take the natural logarithm, and differentiate implicitly.

**Step 1: Collapse the infinite series using $y$.**

$$
y = e^{x + y}
$$

Since $y$ is an exponential, $y > 0$.

**Step 2: Take the natural logarithm on both sides.**

$$
\log_e y = (x + y)\log_e e = x + y
$$

**Step 3: Differentiate implicitly with respect to $x$.**

$$
\frac{1}{y}\frac{dy}{dx} = 1 + \frac{dy}{dx}
$$

**Step 4: Isolate $\frac{dy}{dx}$.**

$$
\left(\frac{1}{y} - 1\right)\frac{dy}{dx} = 1 \implies \left(\frac{1 - y}{y}\right)\frac{dy}{dx} = 1
$$

$$
\frac{dy}{dx} = \frac{y}{1 - y}, \quad \text{provided } y \neq 1
$$

---

### Example 6: Infinite Nested Square Root with Logarithm

If $y = \sqrt{\log x + \sqrt{\log x + \sqrt{\log x + \dots \infty}}}$, find $\frac{dy}{dx}$ (where $\log x$ denotes $\log_e x$).

**Idea / Strategy:** The expression inside the outermost square root after $\log x +$ is $y$ itself. Replace it with $y$, square both sides to remove the radical, and differentiate implicitly.

**Step 1: Collapse the infinite nested radical.**

$$
y = \sqrt{\log x + y}, \quad (x > 0, \; y > 0)
$$

**Step 2: Square both sides.**

$$
y^2 = \log x + y
$$

**Step 3: Differentiate both sides with respect to $x$.**

$$
2y\frac{dy}{dx} = \frac{1}{x} + \frac{dy}{dx}
$$

**Step 4: Isolate $\frac{dy}{dx}$.**

$$
(2y - 1)\frac{dy}{dx} = \frac{1}{x}
$$

$$
\frac{dy}{dx} = \frac{1}{x(2y - 1)}, \quad \text{provided } 2y \neq 1
$$

---

### Example 7: Infinite Power Tower

If $y = (\sin x)^{(\sin x)^{\dots \infty}}$, find $\frac{dy}{dx}$.

**Idea / Strategy:** Since the base $\sin x$ is raised to the exact same infinite power tower, replace the exponent with $y$ to get $y = (\sin x)^y$. Because the variable $y$ appears in the exponent, use logarithmic differentiation.

**Step 1: Collapse the infinite power tower.**

$$
y = (\sin x)^y \quad (\text{defined where } \sin x > 0 \text{ and } y > 0)
$$

**Step 2: Take the natural logarithm on both sides.**

$$
\log_e y = y\log_e(\sin x)
$$

**Step 3: Differentiate both sides with respect to $x$ (using the Product Rule on the right).**

$$
\frac{1}{y}\frac{dy}{dx} = \frac{dy}{dx}\log_e(\sin x) + y \cdot \frac{\cos x}{\sin x}
$$

$$
\frac{1}{y}\frac{dy}{dx} = \frac{dy}{dx}\log_e(\sin x) + y\cot x
$$

**Step 4: Collect $\frac{dy}{dx}$ terms and solve.**

$$
\left(\frac{1}{y} - \log_e(\sin x)\right)\frac{dy}{dx} = y\cot x
$$

$$
\left(\frac{1 - y\log_e(\sin x)}{y}\right)\frac{dy}{dx} = y\cot x
$$

$$
\frac{dy}{dx} = \frac{y^2\cot x}{1 - y\log_e(\sin x)}, \quad \text{provided } 1 - y\log_e(\sin x) \neq 0
$$

---

### Example 8: Finding the Differential Equation of an Infinite Radical (JEE Level)

Find the differential equation satisfied by the function $y = \sqrt{\sin x + \sqrt{\sin x + \sqrt{\sin x + \dots \infty}}}$.

**Idea / Strategy:** Collapse the infinite tail to $y$, square both sides, and differentiate once to eliminate the radical and express the relation purely in terms of $x$, $y$, and $\frac{dy}{dx}$.

**Step 1: Collapse the infinite radical.**

$$
y = \sqrt{\sin x + y}
$$

**Step 2: Square both sides.**

$$
y^2 = \sin x + y
$$

**Step 3: Differentiate both sides with respect to $x$.**

$$
2y\frac{dy}{dx} = \cos x + \frac{dy}{dx}
$$

**Step 4: Rearrange into standard differential equation form.**

$$
(2y - 1)\frac{dy}{dx} = \cos x
$$

---

## Derivative of Homogeneous Equations

A polynomial equation in $x$ and $y$ is **homogeneous** of degree $n$ if every term has the same total degree $n$ (for example, $ax^2 + 2hxy + by^2 = 0$ has degree $2$ in every term).

Geometrically, a homogeneous equation $f(x, y) = 0$ in two variables factors into linear equations of the form $y = mx$ lines passing through the origin! For any point $(x, y)$ on the line $y = mx$ (with $x \neq 0$), the slope of the line is $m = \frac{y}{x}$. Therefore, the derivative $\frac{dy}{dx}$ of a homogeneous equation always simplifies to:

$$
\frac{dy}{dx} = \frac{y}{x}
$$

---

### Example 9: Proving $\frac{dy}{dx} = \frac{y}{x}$ for a General Second-Degree Homogeneous Equation

If $ax^2 + 2hxy + by^2 = 0$, prove that $\frac{dy}{dx} = -\frac{ax + hy}{hx + by} = \frac{y}{x}$.

**Idea / Strategy:** First differentiate the equation implicitly to get $\frac{dy}{dx}$ in terms of $x$ and $y$. Then split the middle term $2hxy = hxy + hxy$ in the original equation and factor by grouping to show that $-\frac{ax + hy}{hx + by}$ equals $\frac{y}{x}$.

**Step 1: Differentiate both sides implicitly with respect to $x$.**

$$
2ax + 2h\left(x\frac{dy}{dx} + y\right) + 2by\frac{dy}{dx} = 0
$$

Divide the entire equation by $2$:

$$
(ax + hy) + (hx + by)\frac{dy}{dx} = 0
$$

**Step 2: Isolate $\frac{dy}{dx}$ (first equality).**

$$
\frac{dy}{dx} = -\frac{ax + hy}{hx + by}, \quad \text{provided } hx + by \neq 0
$$

**Step 3: Use the original homogeneous equation to prove the second equality.**

Split $2hxy$ into $hxy + hxy$:

$$
ax^2 + hxy + hxy + by^2 = 0
$$

Factor $x$ from the first two terms and $y$ from the last two terms:

$$
x(ax + hy) + y(hx + by) = 0
$$

$$
x(ax + hy) = -y(hx + by)
$$

Assuming $x \neq 0$ and $hx + by \neq 0$, divide both sides by $x(hx + by)$:

$$
-\frac{ax + hy}{hx + by} = \frac{y}{x}
$$

**Step 4: Combine both results.**

$$
\frac{dy}{dx} = -\frac{ax + hy}{hx + by} = \frac{y}{x}
$$

Hence proved.

---

## Quick Formula Summary

| Concept | Formula / Method | Condition / Domain |
| :--- | :--- | :--- |
| **Implicit Differentiation** | Differentiate $\phi(x, y) = 0$ w.r.t. $x$ using $\frac{d}{dx}[g(y)] = g'(y)\frac{dy}{dx}$, then isolate $\frac{dy}{dx}$ | Denominator multiplying $\frac{dy}{dx}$ must be non-zero |
| **Explicit Equivalence** | Solve $\phi(x, y) = 0$ for $y = f(x)$ and differentiate; yields the same $\frac{dy}{dx}$ at $(x, y)$ | Branch must satisfy the original equation |
| **Infinite Radical Series** | $y = \sqrt{f(x) + y} \implies y^2 = f(x) + y \implies \frac{dy}{dx} = \frac{f'(x)}{2y - 1}$ | $y > 0$, $f(x) + y \ge 0$, $2y \neq 1$ |
| **Infinite Exponential Tower** | $y = [f(x)]^y \implies \log_e y = y\log_e f(x) \implies \frac{dy}{dx} = \frac{y^2 f'(x)}{f(x)[1 - y\log_e f(x)]}$ | $f(x) > 0$, $y > 0$, $1 - y\log_e f(x) \neq 0$ |
| **Homogeneous Equation** | $ax^2 + 2hxy + by^2 = 0 \implies \frac{dy}{dx} = -\frac{ax + hy}{hx + by} = \frac{y}{x}$ | $x \neq 0$, $hx + by \neq 0$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Forgetting $\frac{dy}{dx}$ on $y$-terms** | Writing $\frac{d}{dx}(y^3) = 3y^2$ or $\frac{d}{dx}(\cos y) = -\sin y$. | Always apply the Chain Rule: $\frac{d}{dx}(y^3) = 3y^2\frac{dy}{dx}$ and $\frac{d}{dx}(\cos y) = -\sin y\frac{dy}{dx}$. |
| **Keeping extraneous branches after squaring** | After squaring $x\sqrt{1+y} + y\sqrt{1+x} = 0$ to get $(x-y)(xy+x+y)=0$, accepting $y = x$ and claiming $\frac{dy}{dx} = 1$. | Always test factored branches in the **original** unsquared equation; $y = x$ fails for $x \neq 0$, leaving only $xy + x + y = 0$. |
| **Treating $y = [f(x)]^{[f(x)]^{\dots}}$ as $x^n$** | Applying the power rule $\frac{d}{dx}[f(x)]^y = y[f(x)]^{y-1}f'(x)$ while forgetting $y$ also varies with $x$. | When both base and exponent depend on $x$, take $\log_e$ on both sides first: $\log_e y = y\log_e f(x)$. |

---

## Quick Check (Try It Yourself)

### Question 1
If $x^2 + y^2 = 25$, find $\frac{dy}{dx}$ using implicit differentiation.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating both sides with respect to $x$:

$$
2x + 2y\frac{dy}{dx} = 0
$$

$$
2y\frac{dy}{dx} = -2x \implies \frac{dy}{dx} = -\frac{x}{y}, \quad (y \neq 0)
$$

</details>

### Question 2
If $y = \sqrt{x + \sqrt{x + \sqrt{x + \dots \infty}}}$ (for $x > 0$), find $\frac{dy}{dx}$.

<details>
<summary>Show Answer & Explanation</summary>

Replace the repeating tail with $y$:

$$
y = \sqrt{x + y} \implies y^2 = x + y
$$

Differentiate both sides with respect to $x$:

$$
2y\frac{dy}{dx} = 1 + \frac{dy}{dx} \implies (2y - 1)\frac{dy}{dx} = 1
$$

$$
\frac{dy}{dx} = \frac{1}{2y - 1}, \quad (2y \neq 1)
$$

</details>

### Question 3
If $x^2 - 5xy + 6y^2 = 0$, find $\frac{dy}{dx}$ in terms of $x$ and $y$.

<details>
<summary>Show Answer & Explanation</summary>

This is a homogeneous equation of degree $2$ ($a = 1$, $2h = -5$, $b = 6$). Differentiating implicitly:

$$2x - 5\left(y + x\frac{dy}{dx}\right) + 12y\frac{dy}{dx} = 0$$

$$(12y - 5x)\frac{dy}{dx} = 5y - 2x \implies \frac{dy}{dx} = \frac{5y - 2x}{12y - 5x}$$

Since $x^2 - 5xy + 6y^2 = (x - 2y)(x - 3y) = 0$ represents lines through the origin, this simplifies directly to $\frac{dy}{dx} = \frac{y}{x}$ (for $x \neq 0$).

</details>

