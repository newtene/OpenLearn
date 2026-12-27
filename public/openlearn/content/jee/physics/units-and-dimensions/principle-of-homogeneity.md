## Introduction

Imagine you are baking a cake and a recipe tells you to add $2\text{ cups}$ of flour to $3\text{ hours}$ of baking time. That instruction makes no physical sense you can measure flour in volume and baking in time, and you can multiply or divide different kinds of quantities (like dividing distance by time to get speed), but you can never add or subtract quantities that represent fundamentally different physical things.

In physics, every equation must obey this same common-sense rule. Whenever two terms are added, subtracted, or set equal to each other in a valid physical formula, they must have the exact same dimensions. This rule is called the **Principle of Homogeneity**, and it is one of the fastest tools in physics for finding the dimensions of unknown constants in complex equations.

Before starting this lesson, make sure you are comfortable with:
- Basic fundamental dimensions: mass ($M$), length ($L$), and time ($T$).
- How to write the dimensional formula of common quantities such as velocity ($[L^1 T^{-1}]$) and force ($[M^1 L^1 T^{-2}]$).

---

## The Principle of Homogeneity

The **Principle of Homogeneity** states that two physical quantities having the same dimensions can be added or subtracted, whereas there is no such restriction for multiplication and division.

Think of it like currency: you can multiply a unit price (dollars per kilogram) by a mass (kilograms) to get a total cost (dollars), even though those two quantities have different dimensions. However, you cannot meaningfully add $5\text{ meters}$ to $10\text{ seconds}$.

### Addition Example: $L + \alpha$

Suppose a formula contains the term $(L + \alpha)$, where $L$ represents length. Because a length can only be added to another length, the unknown quantity $\alpha$ must also represent a length:

$$
[\alpha] = [L]
$$

### Subtraction Example: $F - \beta$

Similarly, consider a term $(F - \beta)$, where $F$ represents force. A force can only be added to or subtracted from another force, and the resulting difference $(F - \beta)$ must also be a force. Therefore, $\beta$ has the same dimensions as force, and the entire expression $(F - \beta)$ shares that same dimension:

$$
[\beta] = [M^1 L^1 T^{-2}]
$$

$$
[F - \beta] = [M^1 L^1 T^{-2}]
$$

---

## Key Points About Dimensionless Functions

Many physics formulas involve angles, trigonometric functions, exponentials, and logarithms. Knowing how dimensions behave inside and around these functions lets you immediately extract unknown constants.

### (i) Angles and Trigonometric Functions Are Dimensionless

An angle $\theta$ is defined as the ratio of arc length $s$ to the radius $r$ of a circle. Since both $s$ and $r$ are lengths, their dimensions cancel completely:

![Circle diagram showing an angle theta subtending an arc of length s with radius r](assets/angle-arc-length-svg.webp)
*Figure: An angle is the ratio of arc length to radius, so both lengths cancel and the angle is dimensionless.*

$$
[\theta] = \left[\frac{s}{r}\right] = \frac{[\text{Arc length}]}{[\text{Radius length}]} = \frac{L}{L} = L^0
$$

Writing this in standard $M, L, T$ form gives:

$$
[\theta] = [M^0 L^0 T^0]
$$

Because trigonometric functions (such as $\sin\theta$, $\cos\theta$, and $\tan\theta$) are functions of an angle and represent ratios of sides, both the angle inside and the trigonometric function itself are dimensionless:

$$
[\sin\theta] = [M^0 L^0 T^0]
$$

### (ii) Exponents and Their Bases Are Dimensionless

In any exponential expression such as $e^{-\alpha t^2}$, both the base ($e$) and the entire exponent ($-\alpha t^2$) must be dimensionless numerical quantities:

![Graph of an exponential decay curve decreasing smoothly toward zero](assets/exponential-decay.webp)
*Figure: Exponential decay curve; the exponent in any physical exponential function must be dimensionless.*

$$
[-\alpha t^2] = [M^0 L^0 T^0] = 1
$$

$$
[e^{-\alpha t^2}] = [M^0 L^0 T^0]
$$

### (iii) Logarithm Functions and Their Arguments Are Dimensionless

In any logarithmic expression such as $\log(a)$, the argument $a$ inside the logarithm and the value of the logarithm itself are both dimensionless:

$$
[a] = [M^0 L^0 T^0] = 1
$$

$$
[\log a] = [M^0 L^0 T^0]
$$

```mermaid
flowchart TD
    A["Inspect the Expression"] --> B{"Contains + or - ?"}
    B -- Yes --> C["Equate dimensions of all added/subtracted terms"]
    B -- No --> D{"Contains trig, exp, or log ?"}
    D -- Yes --> E["Set argument or exponent to M0 L0 T0"]
    E --> F["Treat entire trig/exp/log factor as M0 L0 T0"]
    D -- No --> G["Multiply or divide dimensions directly"]
```

---

## Progressive Worked Examples

### Example 1: Finding Dimensions in an Additive Equation

Find the dimensional formula for $[\alpha]$ and $[\beta]$ in the equation:

$$
\frac{\alpha}{t^2} = Fv + \frac{\beta}{x^2}
$$

where $t$ is time, $F$ is force, $v$ is velocity, and $x$ is distance.

**Idea / Strategy:** By the principle of homogeneity, every term on both sides of the equation must have the exact same dimensions. Start by finding the dimensions of the known term $Fv$, then equate $\frac{\beta}{x^2}$ and $\frac{\alpha}{t^2}$ to it.

Step 1: Find the dimension of the known term $Fv$:

$$
[Fv] = [M^1 L^1 T^{-2}][L^1 T^{-1}] = [M^1 L^2 T^{-3}]
$$

Step 2: Since $\frac{\beta}{x^2}$ is added to $Fv$, its dimension must also be $[M^1 L^2 T^{-3}]$:

$$
\frac{[\beta]}{[x^2]} = [M^1 L^2 T^{-3}]
$$

Substitute $[x^2] = [L^2]$:

$$
[\beta] = [M^1 L^2 T^{-3}][L^2] = [M^1 L^4 T^{-3}]
$$

Step 3: The entire right-hand side $\left(Fv + \frac{\beta}{x^2}\right)$ has dimension $[M^1 L^2 T^{-3}]$, so the left-hand side $\frac{\alpha}{t^2}$ must have the same dimension:

$$
\frac{[\alpha]}{[t^2]} = [M^1 L^2 T^{-3}]
$$

Substitute $[t^2] = [T^2]$:

$$
[\alpha] = [M^1 L^2 T^{-3}][T^2] = [M^1 L^2 T^{-1}]
$$

---

### Example 2: Dimension Inside a Cosine Function

In the expression $\cos(\alpha x)$, where $x$ is distance, find the dimension of $\alpha$.

**Idea / Strategy:** The argument of a trigonometric function is an angle, which is always dimensionless ($[M^0 L^0 T^0] = 1$).

Step 1: Set the argument $\alpha x$ equal to a dimensionless quantity:

$$
[\alpha x] = [M^0 L^0 T^0] = 1
$$

Step 2: Separate the factors and substitute $[x] = [L]$:

$$
[\alpha][x] = 1 \implies [\alpha][L] = 1
$$

Step 3: Solve for $[\alpha]$:

$$
[\alpha] = [L^{-1}]
$$

---

### Example 3: Dimension Inside a Sine Function

In the expression $\sin\left(\frac{kx}{t}\right)$, where $x$ is distance and $t$ is time, find the dimension of $k$.

**Idea / Strategy:** Set the entire fraction inside the sine function to be dimensionless, then solve for $[k]$.

Step 1: Set the argument $\frac{kx}{t}$ to be dimensionless:

$$
\left[\frac{kx}{t}\right] = [M^0 L^0 T^0] = 1
$$

Step 2: Substitute $[x] = [L]$ and $[t] = [T]$:

$$
\frac{[k][L]}{[T]} = 1
$$

Step 3: Solve for $[k]$:

$$
[k] = [T L^{-1}]
$$

---

### Example 4: Combining a Trigonometric Factor with Force and Velocity

Find the dimensions of $\alpha$ and $\beta$ in the equation:

$$
\alpha = \frac{F}{v^2}\sin(\beta t)
$$

where $v$ is velocity, $F$ is force, and $t$ is time.

**Idea / Strategy:** First find $[\beta]$ by making the angle $\beta t$ dimensionless. Then treat $\sin(\beta t)$ as dimensionless to find $[\alpha]$ from $\frac{F}{v^2}$.

Step 1: Set the argument of the sine function to be dimensionless:

$$
[\beta][t] = 1 \implies [\beta][T] = 1 \implies [\beta] = [T^{-1}]
$$

Step 2: Since $\sin(\beta t)$ is dimensionless ($[M^0 L^0 T^0]$), the dimension of $\alpha$ equals the dimension of $\frac{F}{v^2}$:

$$
[\alpha] = \frac{[F]}{[v^2]} = \frac{[M^1 L^1 T^{-2}]}{[L^1 T^{-1}]^2} = \frac{[M^1 L^1 T^{-2}]}{[L^2 T^{-2}]} = [M^1 L^{-1} T^0]
$$

---

### Example 5: Combining a Logarithmic Factor with Force and Velocity

Find the dimensions of $\alpha$ and $\beta$ in the equation:

$$
\alpha = \frac{Fv^2}{\beta^2}\log_e\left(\frac{2\pi\beta}{v^2}\right)
$$

where $F$ is force and $v$ is velocity.

**Idea / Strategy:** Set the argument inside $\log_e$ to be dimensionless to find $[\beta]$, noting that $2\pi$ is a pure number. Then use the fact that $\log_e(\dots)$ is dimensionless to find $[\alpha]$.

Step 1: Set the argument of the logarithm to be dimensionless:

$$
\frac{[2\pi][\beta]}{[v^2]} = 1
$$

Since $[2\pi] = 1$ and $[v^2] = [L^2 T^{-2}]$:

$$
\frac{[1][\beta]}{[L^2 T^{-2}]} = 1 \implies [\beta] = [L^2 T^{-2}]
$$

Step 2: Since $\log_e\left(\frac{2\pi\beta}{v^2}\right)$ is dimensionless, find $[\alpha]$ from $\frac{Fv^2}{\beta^2}$:

$$
[\alpha] = \frac{[F][v^2]}{[\beta^2]} = \frac{[M^1 L^1 T^{-2}][L^2 T^{-2}]}{[L^2 T^{-2}]^2} = \frac{[M^1 L^3 T^{-4}]}{[L^4 T^{-4}]} = [M^1 L^{-1} T^0]
$$

---

### Example 6: Dimension Inside an Exponential Function

The time dependence of a physical quantity $P$ is found to be of the form:

$$
P = P_0 e^{-\alpha t^2}
$$

where $t$ is time and $\alpha$ is some constant. Then the constant $\alpha$ will:

(A) be dimensionless
(B) have dimensions of $T^{-2}$
(C) have dimensions of $P$
(D) have dimensions of $P$ multiplied by $T^{-2}$

**Idea / Strategy:** In $e^x$, the exponent $x$ must be dimensionless. Set the exponent $-\alpha t^2$ equal to $[M^0 L^0 T^0]$ and solve for $[\alpha]$.

Step 1: Equate the dimension of the exponent to $[M^0 L^0 T^0]$:

$$
[\alpha t^2] = [M^0 L^0 T^0]
$$

Step 2: Substitute $[t^2] = [T^2]$:

$$
[\alpha][T^2] = [M^0 L^0 T^0]
$$

Step 3: Solve for $[\alpha]$:

$$
[\alpha] = [M^0 L^0 T^{-2}]
$$

Thus, the correct choice is **(B)**.

---

## Quick Formula Summary

| Quantity / Rule | Formula / Condition | Meaning / Dimensional Result |
|---|---|---|
| Addition / Subtraction | $A \pm B$ | $[A] = [B] = [A \pm B]$ (same dimensions required) |
| Plane Angle | $\theta = \frac{s}{r}$ | $[\theta] = \frac{L}{L} = [M^0 L^0 T^0]$ (dimensionless) |
| Trigonometric Function | $\sin\theta, \cos\theta$ | Argument $[\theta] = 1$ and $[\sin\theta] = [M^0 L^0 T^0]$ |
| Exponential Function | $e^u$ | Base and exponent $[u] = 1$; $[e^u] = [M^0 L^0 T^0]$ |
| Logarithmic Function | $\log_e(a)$ | Argument $[a] = 1$ and $[\log_e(a)] = [M^0 L^0 T^0]$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting that the sum or difference keeps the same dimension**
   - **Wrong:** Thinking $[F - \beta] = 0$ when $[\beta] = [F]$.
   - **Right:** Subtracting one force from another gives a third force, so $[F - \beta] = [F] = [M^1 L^1 T^{-2}]$.

2. **Treating $\sin(\beta t)$ or $\log(a)$ as carrying the dimensions of $\beta$ or $a$**
   - **Wrong:** Keeping $[\sin(\beta t)] = [T^{-1}]$ when solving for an outside multiplier $\alpha$.
   - **Right:** Both the argument ($\beta t$) and the entire function ($\sin(\beta t)$) are dimensionless ($[M^0 L^0 T^0]$).

3. **Assuming pure constants like $2\pi$ affect dimensions**
   - **Wrong:** Assigning a dimension to $2\pi$ inside $\log_e\left(\frac{2\pi\beta}{v^2}\right)$.
   - **Right:** Numerical constants like $2\pi$ are dimensionless ($[2\pi] = 1$), so $[\beta] = [v^2]$.

---

## Quick Check (Try It Yourself)

1. In the equation $y = A \sin(\omega t - kx)$, where $y$ and $x$ are distances and $t$ is time, what are the dimensions of $\omega$ and $k$?

<details>
<summary>Show Answer & Explanation</summary>

Both terms inside the sine function must be dimensionless:

$$
[\omega t] = [M^0 L^0 T^0] \implies [\omega][T] = 1 \implies [\omega] = [T^{-1}]
$$

$$
[kx] = [M^0 L^0 T^0] \implies [k][L] = 1 \implies [k] = [L^{-1}]
$$

</details>

2. If $E = E_0 e^{-\gamma x}$, where $E$ is energy and $x$ is distance, what is the dimensional formula of $\gamma$?

<details>
<summary>Show Answer & Explanation</summary>

The exponent $-\gamma x$ must be dimensionless:

$$
[\gamma x] = [M^0 L^0 T^0] \implies [\gamma][L] = 1 \implies [\gamma] = [L^{-1}]
$$

</details>

3. In the expression $P + \frac{a}{V^2}$, where $P$ is pressure and $V$ is volume, what is the dimensional formula of $a$?

<details>
<summary>Show Answer & Explanation</summary>

By the principle of homogeneity, $\frac{a}{V^2}$ must have the same dimensions as pressure $P$ ($[M^1 L^{-1} T^{-2}]$):

$$
\frac{[a]}{[V^2]} = [P] \implies \frac{[a]}{[L^3]^2} = [M^1 L^{-1} T^{-2}] \implies [a] = [M^1 L^5 T^{-2}]
$$

</details>

