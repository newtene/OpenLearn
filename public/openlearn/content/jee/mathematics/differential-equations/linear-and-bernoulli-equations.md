# Linear Differential Equations and Bernoulli Equations

## Introduction

Many physical, geometric, and chemical processes from radioactive decay and RC circuits to curve families lead to first-order differential equations where the unknown function $y$ and its derivative $\frac{dy}{dx}$ appear in a clean, additive structure rather than tangled inside powers or products. These are **linear differential equations**. Unlike separable or homogeneous equations, a linear differential equation cannot always be factored directly by separating $x$ and $y$, yet it has a universal, guaranteed solving recipe using an **integrating factor (I.F.)** that turns the left-hand side into an exact product-rule derivative.

Even better, many equations that look non-linear at first glance such as **Bernoulli's equation**, which contains an extra $y^n$ term can be transformed into a linear differential equation with a single algebraic substitution.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic differentiation, especially the product rule $\frac{d}{dx}(u \cdot v) = u\frac{dv}{dx} + v\frac{du}{dx}$
- Standard integration techniques (integration by substitution, integration by parts, and partial fractions)
- The concepts of **order** and **degree** of a differential equation

---

## What Is a Linear Differential Equation?

A differential equation is said to be **linear** if the dependent variable and its differential coefficients (derivatives) occur in the **first degree only** and are **not multiplied together**.

### General $n$th-Order Linear Differential Equation

The general $n$th-order linear differential equation has the form:

$$
a_0(x)\frac{d^n y}{dx^n} + a_1(x)\frac{d^{n-1} y}{dx^{n-1}} + \dots + a_n(x)y = \phi(x)
$$

where $a_0(x), a_1(x), \dots, a_n(x)$ are functions of the independent variable $x$ only (called the **coefficients** of the differential equation), and $\phi(x)$ is also a function of $x$ only.

**Why this definition works:** Notice that $x$ can appear in any complicated way such as $x^2$, $\sin x$, or $e^x$ inside the coefficients $a_i(x)$ or $\phi(x)$. Linearity is strictly about how the **dependent variable** $y$ and its derivatives $\frac{dy}{dx}, \frac{d^2 y}{dx^2}, \dots$ appear:
1. Every derivative and $y$ itself must have exponent $1$ (no $y^2$, $\left(\frac{dy}{dx}\right)^3$, $\sqrt{y}$, or $\sin y$).
2. No two of $y, \frac{dy}{dx}, \frac{d^2 y}{dx^2}, \dots$ can be multiplied together (no $y\frac{dy}{dx}$).

### Linear vs. Degree $1$: A Crucial Distinction

A **linear differential equation is always of degree $1$**, because the highest-order derivative appears with exponent $1$ and the equation is already a polynomial in the derivatives.

However, **every differential equation of degree $1$ need not be linear**. For example, consider:

$$
\frac{d^2 y}{dx^2} + \left(\frac{dy}{dx}\right)^3 + y^2 = 0
$$

- Its order is $2$ (highest derivative is $\frac{d^2 y}{dx^2}$).
- Its degree is $1$ (the exponent of the highest-order derivative $\frac{d^2 y}{dx^2}$ is $1$).
- Yet it is **not linear**, because it contains $\left(\frac{dy}{dx}\right)^3$ and $y^2$.

| Property | Linear Differential Equation | Degree $1$ Differential Equation |
| :--- | :--- | :--- |
| Exponent of highest derivative | Always $1$ | Always $1$ |
| Exponents of lower derivatives and $y$ | Must all be $1$ | Can be greater than $1$ (e.g., $\left(\frac{dy}{dx}\right)^3$ or $y^2$) |
| Products like $y \frac{dy}{dx}$ | Never allowed | Allowed if a higher-order derivative has exponent $1$ |
| Implication | Linear $\implies$ Degree $1$ | Degree $1 \not\implies$ Linear |

### Example 1: Identifying a Linear Differential Equation (Easy)

Which of the following equations is linear?

(A) $\frac{dy}{dx} + xy^2 = 1$

(B) $x^2 \frac{dy}{dx} + y = e^x$

(C) $\frac{dy}{dx} + 3y = xy^2$

(D) $x \frac{dy}{dx} + y^2 = \sin x$

**Idea / Strategy:** Check each option to see whether the dependent variable $y$ and its derivative $\frac{dy}{dx}$ appear only in the first degree and are not multiplied together.

**Step-by-step check:**
1. **Option (A):** $\frac{dy}{dx} + xy^2 = 1$ contains $y^2$ (degree $2$ in $y$), so it is **non-linear**.
2. **Option (B):** $x^2 \frac{dy}{dx} + y = e^x$ has $\frac{dy}{dx}$ to the power $1$, $y$ to the power $1$, no products of $y$ and $\frac{dy}{dx}$, and coefficients $x^2$, $1$, $e^x$ depending only on $x$. Therefore, it is **linear**.
3. **Option (C):** $\frac{dy}{dx} + 3y = xy^2$ contains $y^2$, so it is **non-linear**.
4. **Option (D):** $x\frac{dy}{dx} + y^2 = \sin x$ contains $y^2$, so it is **non-linear**.

**Answer:** **(B)**

### Example 2: Identifying a Non-Linear Differential Equation (Medium)

Which of the following equations is non-linear?

(A) $\frac{dy}{dx} = \cos x$

(B) $\frac{d^2 y}{dx^2} + y = 0$

(C) $dx + dy = 0$

(D) $x\left(\frac{dy}{dx}\right) + \frac{3}{\left(\frac{dy}{dx}\right)} = y^2$

**Idea / Strategy:** Clear any fractions involving $\frac{dy}{dx}$ so the equation is written in polynomial form in the derivatives, then check if all terms in $y$ and its derivatives have degree $1$ and no products occur.

**Step-by-step check:**
1. **Option (A):** $\frac{dy}{dx} = \cos x$ has $\frac{dy}{dx}$ in the first degree and no $y$ powers. It is **linear**.
2. **Option (B):** $\frac{d^2 y}{dx^2} + y = 0$ has $\frac{d^2 y}{dx^2}$ and $y$ both in the first degree with constant coefficients. It is **linear**.
3. **Option (C):** $dx + dy = 0$ can be rewritten as $\frac{dy}{dx} + 1 = 0$ (for $dx \neq 0$), which is **linear**.
4. **Option (D):** Multiplying both sides by $\frac{dy}{dx}$ (assuming $\frac{dy}{dx} \neq 0$) gives:

$$
x\left(\frac{dy}{dx}\right)^2 + 3 = y^2 \frac{dy}{dx}
$$

Here $\frac{dy}{dx}$ appears squared, $y$ appears squared, and $y^2$ is multiplied by $\frac{dy}{dx}$. Hence, it is **non-linear**.

**Answer:** **(D)**

---

## First-Order Linear Differential Equations

![Slope field and solution curves of the first-order linear differential equation y' = y](assets/slope-field-linear-de.webp)
*Figure: Slope field and integral curves for the first-order linear differential equation y' = y, illustrating how a family of solution curves corresponds to different values of the integration constant C.*

### Standard Form in $y$ and the Integrating Factor

The most general form of a **first-order linear differential equation in $y$** is:

![Isoclines, slope field, and solution curves for the first-order linear differential equation y' = xy](assets/isoclines-slope-field-linear-de.webp)
*Figure: Slope field (black), isoclines (blue), and solution curves (red) for the first-order linear equation y' = xy (i.e., dy/dx - xy = 0).*

$$
\frac{dy}{dx} + Py = Q
$$

where $P$ and $Q$ are functions of $x$ alone (or constants).

**Intuition:** On the left-hand side, we have $\frac{dy}{dx} + Py$. This looks almost like the product rule $\frac{d}{dx}(\mu y) = \mu\frac{dy}{dx} + \frac{d\mu}{dx}y$, except $\mu$ is missing! If we can find a multiplier $\mu(x)$ called the **Integrating Factor (I.F.)** such that multiplying the equation by $\mu(x)$ turns the left-hand side into $\frac{d}{dx}(\mu y)$, we can integrate both sides immediately.

**Step-by-step derivation:**

1. Multiply both sides of $\frac{dy}{dx} + Py = Q$ by $e^{\int P\,dx}$:

$$
e^{\int P\,dx}\left[\frac{dy}{dx} + Py\right] = Q e^{\int P\,dx}
$$

2. By the product rule, the derivative of $y \cdot e^{\int P\,dx}$ with respect to $x$ is:

$$
\frac{d}{dx}\left(e^{\int P\,dx} \cdot y\right) = e^{\int P\,dx}\frac{dy}{dx} + y \cdot e^{\int P\,dx} \cdot P = e^{\int P\,dx}\left[\frac{dy}{dx} + Py\right]
$$

3. Therefore, the equation becomes:

$$
\frac{d}{dx}\left(e^{\int P\,dx} \cdot y\right) = Q e^{\int P\,dx}
$$

4. Integrating both sides with respect to $x$ gives the **general solution**:

$$
y e^{\int P\,dx} = \int Q e^{\int P\,dx}\,dx + c
$$

or concisely:

$$
y(\text{I.F.}) = \int Q(\text{I.F.})\,dx + c, \quad \text{where } \text{I.F.} = e^{\int P\,dx}
$$

The factor $e^{\int P\,dx}$ is called the **integrating factor (I.F.)** because multiplying by it makes the left-hand side the exact differential coefficient of $y \cdot e^{\int P\,dx}$.

### Linear Differential Equation in $x$

Sometimes a differential equation is **not linear in $y$**, but becomes linear if we treat **$y$ as the independent variable** and **$x$ as the dependent variable**. For example, $(x + y + 1)\frac{dy}{dx} = y^2 + 3$ is non-linear in $y$? Wait in $y$ it has $y^2$, whereas rewriting it as:

$$
(y^2 + 3)\frac{dx}{dy} = x + y + 1 \implies \frac{dx}{dy} - \frac{1}{y^2 + 3}x = \frac{y + 1}{y^2 + 3}
$$

makes it **linear in $x$**!

The standard form of a **first-order linear differential equation in $x$** is:

$$
\frac{dx}{dy} + Px = Q
$$

where $P$ and $Q$ are functions of $y$ alone (or constants). Its integrating factor and general solution are:

$$
\text{I.F.} = e^{\int P\,dy}, \qquad x(\text{I.F.}) = \int Q(\text{I.F.})\,dy + c
$$

```mermaid
flowchart TD
    A["First-Order DE"] --> B{"Can it be written as dy/dx + P(x)y = Q(x)?"}
    B -- "Yes" --> C["Linear in y: I.F. = exp(∫P(x)dx)"]
    B -- "No" --> D{"Can it be written as dx/dy + P(y)x = Q(y)?"}
    D -- "Yes" --> E["Linear in x: I.F. = exp(∫P(y)dy)"]
    D -- "No" --> F{"Is it of the form dy/dx + Py = Qy^n?"}
    F -- "Yes" --> G["Bernoulli's Equation: divide by y^n, set t = y^(1-n)"]
    F -- "No" --> H["Try substitution (e.g. u = sin y) or other methods"]
```

### Example 3: Solving a Linear DE in $y$ (Easy)

Find the solution of the differential equation:

$$
(x^2 - 1)\frac{dy}{dx} + 2xy = \frac{1}{x^2 - 1}
$$

**Idea / Strategy:** Divide by $(x^2 - 1)$ to bring the equation into the standard linear form $\frac{dy}{dx} + Py = Q$, compute the integrating factor, and integrate.

**Domain check:** The equation requires $x^2 - 1 \neq 0$, so $x \neq \pm 1$.

**Step 1: Convert to standard form.**

Dividing both sides by $(x^2 - 1)$ gives:

$$
\frac{dy}{dx} + \frac{2x}{x^2 - 1}y = \frac{1}{(x^2 - 1)^2}
$$

Comparing with $\frac{dy}{dx} + Py = Q$, we have:

$$
P = \frac{2x}{x^2 - 1}, \qquad Q = \frac{1}{(x^2 - 1)^2}
$$

**Step 2: Find the Integrating Factor (I.F.).**

$$
\text{I.F.} = e^{\int P\,dx} = e^{\int \frac{2x}{x^2 - 1}\,dx} = e^{\ln(x^2 - 1)} = x^2 - 1
$$

*(Note: $\int \frac{2x}{x^2 - 1}\,dx = \ln|x^2 - 1|$; whether $x^2 - 1 > 0$ or $x^2 - 1 < 0$, the constant sign factor cancels across both sides of the equation, so we may use $\text{I.F.} = x^2 - 1$.)*

**Step 3: Multiply by I.F. and integrate.**

Multiplying the standard-form equation by $(x^2 - 1)$ gives back:

$$
(x^2 - 1)\frac{dy}{dx} + 2xy = \frac{1}{x^2 - 1}
$$

Using $y(\text{I.F.}) = \int Q(\text{I.F.})\,dx + C$:

$$
y(x^2 - 1) = \int \frac{1}{(x^2 - 1)^2}(x^2 - 1)\,dx + C = \int \frac{1}{x^2 - 1}\,dx + C
$$

**Step 4: Evaluate the integral.**

Using $\int \frac{1}{x^2 - a^2}\,dx = \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right|$ with $a = 1$:

$$
y(x^2 - 1) = \frac{1}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C
$$

**Answer:** $y(x^2 - 1) = \frac{1}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C$

### Example 4: Switching Variables to Form a Linear DE in $x$ (Medium)

Solve the differential equation:

$$
(1 + y^2) + \left(x - e^{\tan^{-1} y}\right)\frac{dy}{dx} = 0
$$

**Idea / Strategy:** Notice that $x$ appears only once and linearly, whereas $y$ is trapped inside $1 + y^2$ and $e^{\tan^{-1} y}$. Rewrite the equation in terms of $\frac{dx}{dy}$ to make it a first-order linear differential equation in $x$.

**Step 1: Rewrite as a linear DE in $x$.**

Rearranging the terms (assuming $\frac{dy}{dx} \neq 0$):

$$
(1 + y^2)\frac{dx}{dy} + x = e^{\tan^{-1} y}
$$

Dividing by $(1 + y^2)$ (which is always positive for real $y$):

$$
\frac{dx}{dy} + \frac{1}{1 + y^2}x = \frac{e^{\tan^{-1} y}}{1 + y^2}
$$

This is linear in $x$ with $P(y) = \frac{1}{1 + y^2}$ and $Q(y) = \frac{e^{\tan^{-1} y}}{1 + y^2}$.

**Step 2: Find the Integrating Factor.**

$$
\text{I.F.} = e^{\int \frac{1}{1 + y^2}\,dy} = e^{\tan^{-1} y}
$$

**Step 3: Apply the solution formula and integrate.**

$$
x e^{\tan^{-1} y} = \int \frac{e^{\tan^{-1} y} \cdot e^{\tan^{-1} y}}{1 + y^2}\,dy
$$

Let $t = e^{\tan^{-1} y}$. Differentiating with respect to $y$ gives:

$$
dt = \frac{e^{\tan^{-1} y}}{1 + y^2}\,dy
$$

Substituting into the integral:

$$
x e^{\tan^{-1} y} = \int t\,dt = \frac{t^2}{2} + \frac{c}{2}
$$

Replacing $t = e^{\tan^{-1} y}$ and multiplying both sides by $2$:

$$
2x e^{\tan^{-1} y} = e^{2\tan^{-1} y} + c
$$

**Answer:** $2x e^{\tan^{-1} y} = e^{2\tan^{-1} y} + c$

### Example 5: Linear DE via Trigonometric Substitution (JEE Level)

Solve the differential equation:

$$
\frac{dy}{dx} = \tan y \cot x - \sec y \cos x
$$

by rewriting it in the form $(\sin x - u)\cos x\,dx + \sin x\,du = 0$ with $u = \sin y$.

**Idea / Strategy:** Express $\tan y$ and $\sec y$ in terms of $\sin y$ and $\cos y$, clear denominators to spot $\cos y\,dy = d(\sin y)$, and convert the equation into a first-order linear DE in $u = \sin y$.

**Domain check:** The original equation requires $\cos x \neq 0$, $\sin x \neq 0$, and $\cos y \neq 0$.

**Step 1: Rewrite using sines and cosines.**

$$
\frac{dy}{dx} = \frac{\sin y}{\cos y}\cdot\frac{\cos x}{\sin x} - \frac{\cos x}{\cos y}
$$

Multiplying both sides by $\sin x \cos y\,dx$ gives:

$$
\sin x \cos y\,dy = (\sin y \cos x - \sin x \cos x)\,dx
$$

Rearranging:

$$
(\sin x - \sin y)\cos x\,dx + \sin x \cos y\,dy = 0
$$

**Step 2: Substitute $u = \sin y$.**

Since $u = \sin y$, we have $du = \cos y\,dy$. Substituting gives:

$$
(\sin x - u)\cos x\,dx + \sin x\,du = 0
$$

Dividing by $\sin x\,dx$ (for $\sin x \neq 0$):

$$
\frac{du}{dx} - u\frac{\cos x}{\sin x} = -\cos x
$$

This is a **first-order linear differential equation in $u$**, with $P(x) = -\frac{\cos x}{\sin x}$ and $Q(x) = -\cos x$.

**Step 3: Find the Integrating Factor.**

$$
\text{I.F.} = e^{\int -\frac{\cos x}{\sin x}\,dx} = e^{-\ln|\sin x|} = \frac{1}{|\sin x|}
$$

Working on an interval where $\sin x > 0$ (or absorbing the sign into the arbitrary constant), we take $\text{I.F.} = \frac{1}{\sin x}$.

**Step 4: Solve for $u$ and back-substitute.**

$$
u \cdot \frac{1}{\sin x} = -\int \frac{\cos x}{\sin x}\,dx + C = -\ln|\sin x| + C
$$

Multiplying by $\sin x$:

$$
u = -\sin x \ln|\sin x| + C\sin x
$$

Substituting back $u = \sin y$:

$$
\sin y = -\sin x \ln|\sin x| + C\sin x
$$

**Answer:** $\sin y = -\sin x \ln|\sin x| + C\sin x$

---

## Equations Reducible to Linear Form (Bernoulli's Equation)

### Definition and Derivation

An equation of the form:

$$
\frac{dy}{dx} + Py = Qy^n
$$

where $P$ and $Q$ are functions of $x$ alone (or constants) and $n \neq 0, 1$, is called **Bernoulli's equation**.

*(Note: If $n = 0$, it is already linear; if $n = 1$, it is variable-separable.)*

**Intuition:** The $y^n$ on the right-hand side is the only obstacle to linearity. If we divide the entire equation by $y^n$, the right-hand side becomes a pure function of $x$, while the middle term becomes $P y^{1-n}$ and the first term becomes $y^{-n}\frac{dy}{dx}$ which is proportional to the derivative of $y^{1-n}$!

**Step-by-step derivation:**

1. Divide both sides of $\frac{dy}{dx} + Py = Qy^n$ by $y^n$ (assuming $y \neq 0$ when $n > 0$):

$$
y^{-n}\frac{dy}{dx} + P y^{-n+1} = Q
$$

2. Substitute $t = y^{-n+1}$ (i.e., $t = y^{1-n}$). Differentiating with respect to $x$:

$$
\frac{dt}{dx} = (1 - n)y^{-n}\frac{dy}{dx} \implies y^{-n}\frac{dy}{dx} = \frac{1}{1 - n}\frac{dt}{dx}
$$

3. Substitute into the divided equation:

$$
\frac{1}{1 - n}\frac{dt}{dx} + Pt = Q
$$

4. Multiply through by $(1 - n)$:

$$
\frac{dt}{dx} + P(1 - n)t = Q(1 - n)
$$

This is a **first-order linear differential equation in $t$**, which can be solved using $\text{I.F.} = e^{\int P(1 - n)\,dx}$.

### Example 6: Standard Bernoulli's Equation (Easy)

Solve the differential equation:

$$
x\frac{dy}{dx} + y = x^3 y^6
$$

**Idea / Strategy:** Divide by $x$ and $y^6$ to put the equation in Bernoulli form, then substitute $v = y^{-5}$ to reduce it to a linear differential equation.

**Domain check:** Dividing by $x$ and $y^6$ assumes $x \neq 0$ and $y \neq 0$ (note that $y = 0$ is also a trivial solution of the original equation).

**Step 1: Divide by $xy^6$.**

$$
\frac{1}{y^6}\frac{dy}{dx} + \frac{1}{xy^5} = x^2
$$

**Step 2: Substitute $v = y^{-5}$.**

Differentiating $v = y^{-5}$ with respect to $x$:

$$
\frac{dv}{dx} = -5y^{-6}\frac{dy}{dx} \implies \frac{1}{y^6}\frac{dy}{dx} = -\frac{1}{5}\frac{dv}{dx}
$$

Substituting into the equation gives:

$$
-\frac{1}{5}\frac{dv}{dx} + \frac{1}{x}v = x^2
$$

Multiplying by $-5$:

$$
\frac{dv}{dx} - \frac{5}{x}v = -5x^2
$$

This is linear in $v$ with $P = -\frac{5}{x}$ and $Q = -5x^2$.

**Step 3: Find the Integrating Factor.**

$$
\text{I.F.} = e^{\int -\frac{5}{x}\,dx} = e^{-5\ln|x|} = \frac{1}{x^5}
$$

*(For $x > 0$, or absorbing sign into $c$.)*

**Step 4: Solve for $v$ and back-substitute.**

$$
v \cdot \frac{1}{x^5} = \int (-5x^2)\cdot \frac{1}{x^5}\,dx + c = \int -5x^{-3}\,dx + c
$$

$$
\frac{v}{x^5} = -5\left(\frac{x^{-2}}{-2}\right) + c = \frac{5}{2}x^{-2} + c
$$

Replacing $v = y^{-5}$:

$$
y^{-5} x^{-5} = \frac{5}{2}x^{-2} + c
$$

**Answer:** $y^{-5}x^{-5} = \frac{5}{2}x^{-2} + c$ (along with the trivial solution $y = 0$).

### Example 7: Trigonometric Bernoulli's Equation (Medium)

Find the solution of the differential equation:

$$
\frac{dy}{dx} - y\tan x = -y^2 \sec x
$$

**Idea / Strategy:** This is a Bernoulli equation with $n = 2$. Divide by $y^2$ and substitute $v = \frac{1}{y}$ to convert it into a linear differential equation in $v$.

**Domain check:** $\cos x \neq 0$, and dividing by $y^2$ assumes $y \neq 0$ (note $y = 0$ is a trivial solution).

**Step 1: Divide by $y^2$.**

$$
\frac{1}{y^2}\frac{dy}{dx} - \frac{1}{y}\tan x = -\sec x
$$

**Step 2: Substitute $v = \frac{1}{y}$.**

Differentiating with respect to $x$:

$$
\frac{dv}{dx} = -\frac{1}{y^2}\frac{dy}{dx}
$$

Substituting into the equation:

$$
-\frac{dv}{dx} - v\tan x = -\sec x \implies \frac{dv}{dx} + v\tan x = \sec x
$$

This is linear in $v$ with $P = \tan x$ and $Q = \sec x$.

**Step 3: Find the Integrating Factor.**

$$
\text{I.F.} = e^{\int \tan x\,dx} = e^{\ln|\sec x|} = |\sec x|
$$

**Step 4: Solve for $v$ and back-substitute.**

Working on an interval where $\sec x$ has constant sign (so $|\sec x| = \pm\sec x$):

$$
v|\sec x| = \int \sec x \cdot \sec x\,dx + c = \int \sec^2 x\,dx + c = \tan x + c
$$

Replacing $v = y^{-1}$:

$$
y^{-1}|\sec x| = \tan x + c
$$

**Answer:** $y^{-1}|\sec x| = \tan x + c$ (along with $y = 0$).

### Example 8: Bernoulli's Equation Requiring Integration by Parts (JEE Level)

Solve the differential equation:

$$
(y\log x - 1)y\,dx = x\,dy
$$

**Idea / Strategy:** Rearrange the equation to group $\frac{dy}{dx}$ and $y$ on one side and $y^2 \log x$ on the other, revealing a Bernoulli equation with $n = 2$.

**Domain check:** $\log x$ requires $x > 0$, and dividing by $y^2$ assumes $y \neq 0$ (note $y = 0$ is a trivial solution).

**Step 1: Rearrange into Bernoulli form.**

Expanding the left-hand side:

$$
y^2\log x\,dx - y\,dx = x\,dy \implies x\frac{dy}{dx} + y = y^2\log x
$$

Dividing both sides by $xy^2$:

$$
\frac{1}{y^2}\frac{dy}{dx} + \frac{1}{xy} = \frac{1}{x}\log x
$$

**Step 2: Substitute $v = \frac{1}{y}$.**

Since $\frac{dv}{dx} = -\frac{1}{y^2}\frac{dy}{dx}$, the equation becomes:

$$
-\frac{dv}{dx} + \frac{1}{x}v = \frac{1}{x}\log x \implies \frac{dv}{dx} - \frac{1}{x}v = -\frac{1}{x}\log x
$$

This is linear in $v$ with $P = -\frac{1}{x}$ and $Q = -\frac{1}{x}\log x$.

**Step 3: Find the Integrating Factor.**

$$
\text{I.F.} = e^{\int -\frac{1}{x}\,dx} = e^{-\ln x} = \frac{1}{x} \quad (x > 0)
$$

**Step 4: Solve for $v$ using integration by parts.**

$$
v \cdot \frac{1}{x} = \int \left(-\frac{1}{x}\log x\right)\frac{1}{x}\,dx = -\int \frac{\log x}{x^2}\,dx
$$

Integrate by parts with $u = \log x$ ($du = \frac{1}{x}\,dx$) and $dw = -x^{-2}\,dx$ ($w = \frac{1}{x}$):

$$
-\int \frac{\log x}{x^2}\,dx = \frac{\log x}{x} - \int \frac{1}{x}\cdot\frac{1}{x}\,dx = \frac{\log x}{x} + \frac{1}{x} + C
$$

**Step 5: Simplify and back-substitute.**

Multiplying both sides by $x$:

$$
v = 1 + \log x + Cx = \log(ex) + Cx
$$

Replacing $v = \frac{1}{y}$:

$$
\frac{1}{y} = \log(ex) + Cx \quad \text{or} \quad y(\log(ex) + Cx) = 1
$$

**Answer:** $y(\log(ex) + Cx) = 1$ (along with $y = 0$).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| $n$th-Order Linear DE | $a_0(x)\frac{d^n y}{dx^n} + a_1(x)\frac{d^{n-1} y}{dx^{n-1}} + \dots + a_n(x)y = \phi(x)$ | $y$ and all derivatives in degree $1$, no products among them |
| First-Order Linear DE in $y$ | $\frac{dy}{dx} + Py = Q$, $\text{I.F.} = e^{\int P\,dx}$, $y(\text{I.F.}) = \int Q(\text{I.F.})\,dx + c$ | $P, Q$ are functions of $x$ only (or constants) |
| First-Order Linear DE in $x$ | $\frac{dx}{dy} + Px = Q$, $\text{I.F.} = e^{\int P\,dy}$, $x(\text{I.F.}) = \int Q(\text{I.F.})\,dy + c$ | $P, Q$ are functions of $y$ only (or constants) |
| Bernoulli's Equation | $\frac{dy}{dx} + Py = Qy^n$; divide by $y^n$ and set $t = y^{1-n}$ | $n \neq 0, 1$; $y \neq 0$ when $n > 0$; $P, Q$ functions of $x$ |
| Reduced Bernoulli Form | $\frac{dt}{dx} + P(1 - n)t = Q(1 - n)$ | Linear in $t = y^{-n+1}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to normalize the coefficient of $\frac{dy}{dx}$ to $1$ before reading $P$ and $Q$:**
   - **Wrong:** For $(x^2 - 1)\frac{dy}{dx} + 2xy = \frac{1}{x^2 - 1}$, taking $P = 2x$.
   - **Right:** Always divide by the leading coefficient first so the equation is in the form $\frac{dy}{dx} + Py = Q$. Here $P = \frac{2x}{x^2 - 1}$.

2. **Confusing "Degree $1$" with "Linear":**
   - **Wrong:** Assuming $\frac{d^2 y}{dx^2} + \left(\frac{dy}{dx}\right)^3 + y^2 = 0$ is linear because its degree is $1$.
   - **Right:** Linearity requires *every* derivative and $y$ to appear in the first degree and not be multiplied together. Degree $1$ only checks the highest-order derivative.

3. **Dropping the $(1 - n)$ factor in Bernoulli's substitution:**
   - **Wrong:** When setting $t = y^{1-n}$ in $y^{-n}\frac{dy}{dx} + P y^{1-n} = Q$, replacing $y^{-n}\frac{dy}{dx}$ directly with $\frac{dt}{dx}$.
   - **Right:** Since $\frac{dt}{dx} = (1 - n)y^{-n}\frac{dy}{dx}$, you must multiply the equation by $(1 - n)$ to get $\frac{dt}{dx} + P(1 - n)t = Q(1 - n)$.

4. **Missing the $x$-linear form ($\frac{dx}{dy} + Px = Q$):**
   - **Wrong:** Spending minutes trying to force $(1 + y^2) + (x - e^{\tan^{-1} y})\frac{dy}{dx} = 0$ into $\frac{dy}{dx} + Py = Q$.
   - **Right:** Whenever $x$ appears linearly (power $1$, not inside transcendental functions) while $y$ appears non-linearly, immediately invert $\frac{dy}{dx}$ to $\frac{dx}{dy}$ and solve as a linear DE in $x$.

---

## Quick Check (Try It Yourself)

### Question 1
Determine whether the differential equation $x\frac{d^2 y}{dx^2} + y\frac{dy}{dx} = \sin x$ is linear or non-linear, and state its order and degree.

<details>
<summary>Show Answer & Explanation</summary>

- **Order:** $2$ (highest derivative is $\frac{d^2 y}{dx^2}$).
- **Degree:** $1$ (exponent of $\frac{d^2 y}{dx^2}$ is $1$).
- **Linearity:** **Non-linear**, because the dependent variable $y$ and its derivative $\frac{dy}{dx}$ are multiplied together in the term $y\frac{dy}{dx}$.

</details>

### Question 2
Find the integrating factor of the differential equation $(1 + y^2)\frac{dx}{dy} + x = e^{\tan^{-1} y}$.

<details>
<summary>Show Answer & Explanation</summary>

Dividing both sides by $(1 + y^2)$ gives the linear DE in $x$:

$$\frac{dx}{dy} + \frac{1}{1 + y^2}x = \frac{e^{\tan^{-1} y}}{1 + y^2}$$

Here $P(y) = \frac{1}{1 + y^2}$, so the integrating factor is:

$$\text{I.F.} = e^{\int \frac{1}{1 + y^2}\,dy} = e^{\tan^{-1} y}$$

</details>

### Question 3
In Bernoulli's equation $\frac{dy}{dx} + \frac{y}{x} = x^2 y^6$, what substitution reduces it to a linear differential equation, and what is the resulting linear equation?

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 6$. Dividing by $y^6$ gives:

$$y^{-6}\frac{dy}{dx} + \frac{1}{x}y^{-5} = x^2$$

Substitute $t = y^{1 - 6} = y^{-5}$, so $\frac{dt}{dx} = -5y^{-6}\frac{dy}{dx}$, or $y^{-6}\frac{dy}{dx} = -\frac{1}{5}\frac{dt}{dx}$.

Substituting gives $-\frac{1}{5}\frac{dt}{dx} + \frac{1}{x}t = x^2$, which simplifies to the linear equation:

$$\frac{dt}{dx} - \frac{5}{x}t = -5x^2$$

</details>

