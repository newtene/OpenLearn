# Differential Equations: Definitions, Order, and Degree

## Introduction

In physics, chemistry, and engineering, we rarely know the formula for a quantity directly instead, we know how fast it changes. Whether it is a cooling cup of coffee, a radioactive sample decaying over time, or a particle accelerating under gravity, nature speaks in **rates of change**. A **differential equation** is the mathematical language that connects a quantity with its rates of change (derivatives).

Think of a differential equation as a **rule of motion** rather than a static snapshot. An algebraic equation like $x^2 - 5x + 6 = 0$ asks for specific numbers $x$. A differential equation like $\frac{dy}{dx} = y$ asks for an entire **function** $y = f(x)$ whose slope at every point equals its height.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic differentiation rules (including higher-order derivatives such as $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$).
- The difference between independent variables (inputs like $x$ or $t$) and dependent variables (outputs like $y$ or $s$).
- Polynomials and exponents (including fractional powers and radicals).

---

## 1. What Is a Differential Equation? (ODE vs. PDE)

![Direction plot and family of solution curves for the first-order ordinary differential equation y = dy/dx](assets/ode-direction-field-svg.webp)
*Figure: Geometric meaning of an ordinary differential equation: dy/dx = y prescribes a slope at every point, generating a family of exponential solution curves.*

### Intuition & Definition

A **differential equation** is an equation that relates an **independent variable**, a **dependent variable**, and one or more **derivatives** (differential coefficients) of the dependent variable with respect to the independent variable(s).

Depending on how many independent variables are present, differential equations split into two major families:

| Feature | Ordinary Differential Equation (ODE) | Partial Differential Equation (PDE) |
| :--- | :--- | :--- |
| **Independent Variables** | Exactly **one** independent variable (e.g., $x$ or $t$) | **Two or more** independent variables (e.g., $x, y, z$) |
| **Type of Derivatives** | Ordinary derivatives ($\frac{dy}{dx}, \frac{d^2y}{dx^2}, \dots$) | Partial derivatives ($\frac{\partial u}{\partial x}, \frac{\partial u}{\partial y}, \dots$) |
| **JEE Syllabus Focus** | Primary focus of JEE Main & Advanced | Outside standard JEE calculus scope (recognition only) |
| **Example** | $\frac{d^2y}{dx^2} - 2\frac{dy}{dx} + \cos x = 0$ | $\frac{\partial u}{\partial x} + \frac{\partial u}{\partial y} + \frac{\partial u}{\partial z} = 0$ |

In an **Ordinary Differential Equation (ODE)**, the dependent variable $y$ changes with respect to only one input $x$, so the equation expresses a relationship between $x$, $y$, and ordinary derivatives $\frac{dy}{dx}, \frac{d^2y}{dx^2}, \dots, \frac{d^ny}{dx^n}$. In a **Partial Differential Equation (PDE)**, the dependent variable $u$ depends on multiple inputs (such as $x, y, z$), so partial derivatives appear.

### Example 1: Identifying Differential Equations and Their Types (Easy)

**Idea / Strategy:** Check whether the equation contains at least one derivative, and count the number of independent variables with respect to which differentiation is performed.

Classify each of the following as an Ordinary Differential Equation (ODE), a Partial Differential Equation (PDE), or neither:
1. $\frac{d^2y}{dx^2} - 2\frac{dy}{dx} + \cos x = 0$
2. $\frac{\partial u}{\partial x} + \frac{\partial u}{\partial y} + \frac{\partial u}{\partial z} = 0$
3. $y = x^2 + 3x + 5$

**Step-by-step Solution:**
1. In $\frac{d^2y}{dx^2} - 2\frac{dy}{dx} + \cos x = 0$, the dependent variable is $y$ and the **only** independent variable is $x$. Since it involves ordinary derivatives with respect to a single independent variable, it is an **ODE**.
2. In $\frac{\partial u}{\partial x} + \frac{\partial u}{\partial y} + \frac{\partial u}{\partial z} = 0$, the dependent variable is $u$, and differentiation is taken with respect to **three** independent variables ($x, y, z$). Hence, it is a **PDE**.
3. In $y = x^2 + 3x + 5$, there are **no derivatives** at all. It is an algebraic equation, **not** a differential equation.

### Example 2: Recognizing ODEs When Variables Are Renamed (Medium)

**Idea / Strategy:** Do not assume the independent variable is always $x$ and the dependent variable is always $y$. Look at the denominator of the derivative to identify the independent variable.

Identify the independent variable, dependent variable, and type of differential equation for:

$$
t^2 \frac{d^2s}{dt^2} + 3s \frac{ds}{dt} = \sin t
$$

**Step-by-step Solution:**
1. Look at the differential coefficients $\frac{ds}{dt}$ and $\frac{d^2s}{dt^2}$. Both differentiate $s$ with respect to $t$.
2. Therefore, $t$ is the **single independent variable**, and $s$ is the **dependent variable**.
3. Since there is only one independent variable ($t$), this is an **Ordinary Differential Equation (ODE)**.

---

## 2. Order of a Differential Equation

![Slope field of a first-order ordinary differential equation dy/dx = x^2 - x - 2 with sample solution curves](assets/slope-field-first-order-svg.webp)
*Figure: Slope field of the first-order differential equation dy/dx = x^2 - x - 2 showing how a first-order equation determines tangent slopes everywhere in the plane.*

### Intuition & Definition

The **order** of a differential equation tells you the "deepest" rate of change appearing in the equation whether it involves velocity (first derivative), acceleration (second derivative), or higher rates.

> **Definition:** The **order** of a differential equation is the order of the **highest differential coefficient** (highest-order derivative) occurring in it.

Key properties of order:
- Order is always a **positive integer** ($1, 2, 3, \dots$) for any differential equation.
- Unlike degree, the order of a differential equation **always exists** and does **not** require the equation to be a polynomial in derivatives.

### Example 3: Finding the Order of Polynomial and Non-Polynomial Equations (Easy)

**Idea / Strategy:** Scan the entire equation for all derivatives ($\frac{dy}{dx}, \frac{d^2y}{dx^2}, \frac{d^3y}{dx^3}, \dots$) and pick the highest derivative index. Ignore powers outside the derivatives.

Find the order of each differential equation:
1. $\frac{dy}{dx} = 3x + 5$
2. $\frac{d^2y}{dx^2} = \sin\left(\frac{dy}{dx}\right)$
3. $\left(\frac{d^2s}{dt^2}\right)^2 + 3\left(\frac{ds}{dt}\right)^3 + 4 = 0$

**Step-by-step Solution:**
1. In $\frac{dy}{dx} = 3x + 5$, the only derivative present is $\frac{dy}{dx}$ (first derivative). Thus, **order = $1$**.
2. In $\frac{d^2y}{dx^2} = \sin\left(\frac{dy}{dx}\right)$, the derivatives present are $\frac{d^2y}{dx^2}$ (order $2$) and $\frac{dy}{dx}$ (order $1$). Even though $\frac{dy}{dx}$ is inside $\sin$, the highest-order derivative is $\frac{d^2y}{dx^2}$. Thus, **order = $2$**.
3. In $\left(\frac{d^2s}{dt^2}\right)^2 + 3\left(\frac{ds}{dt}\right)^3 + 4 = 0$, the derivatives are $\frac{d^2s}{dt^2}$ (order $2$) and $\frac{ds}{dt}$ (order $1$). Do not get distracted by the exponent $3$ on $\frac{ds}{dt}$! The highest-order derivative is $\frac{d^2s}{dt^2}$, so **order = $2$**.

### Example 4: Order with Mixed Notations and Hidden Derivatives (Medium)

**Idea / Strategy:** Convert prime notation ($y', y'', y'''$) or integral terms into standard derivative notation before identifying the highest-order derivative.

Find the order of the differential equation:

$$
(y''')^2 + (y'')^3 + (y')^4 + y^5 = 0
$$

**Step-by-step Solution:**
1. Rewrite the prime notations explicitly:
   - $y' = \frac{dy}{dx}$ (order $1$)
   - $y'' = \frac{d^2y}{dx^2}$ (order $2$)
   - $y''' = \frac{d^3y}{dx^3}$ (order $3$)
2. Note that $y^5$ is a power of the dependent variable $y$, not a derivative.
3. The highest-order derivative occurring in the equation is $y''' = \frac{d^3y}{dx^3}$.
4. Therefore, **order = $3$**.

---

## 3. Degree of a Differential Equation

### Intuition & Definition

While **order** asks "what is the highest derivative?", **degree** asks "what is the highest power of that highest derivative?" **provided** the equation is first cleaned up into a polynomial in all its derivatives.

> **Definition:** The **degree** of a differential equation is the **highest exponent of the highest-order differential coefficient**, when the differential equation is expressed as a **polynomial in all the differential coefficients**.

### General Polynomial Form of Order $m$ and Degree $n_1$

When a differential equation of order $m$ can be written as a polynomial in all its differential coefficients $\frac{d^m y}{dx^m}, \frac{d^{m-1}y}{dx^{m-1}}, \dots, \frac{dy}{dx}$, it takes the general form:

$$
a_{0,0} + \sum_{i=1}^{n_1} a_{i,1}\left(\frac{d^m y}{dx^m}\right)^i + \sum_{i=1}^{n_2} a_{i,2}\left(\frac{d^{m-1} y}{dx^{m-1}}\right)^i + \dots = 0
$$

where:
- Each coefficient $a_{i,j}$ is some expression in $x$ and $y$ only (no derivatives inside $a_{i,j}$).
- The leading coefficient satisfies $a_{n_1,1} \neq 0$.
- The **order** is $m$, and the **degree** is $n_1$.

### Three Essential Rules (Notes) for Degree

1. **Free from radicals and fractions:** Before reading off the degree, the exponents of **all** differential coefficients (not just the highest-order one!) must be cleared of radicals (like $\sqrt{\phantom{x}}$) and fractional powers (like $(\cdot)^{3/2}$ or $(\cdot)^{-1}$).
2. **Always a positive natural number:** Whenever the degree exists, it is a positive natural number ($1, 2, 3, \dots$).
3. **May or may not exist:** If any derivative is trapped inside a non-polynomial function (such as $\sin\left(\frac{dy}{dx}\right)$, $\cos(y'')$, $e^{y'}$, $\ln\left(\frac{dy}{dx}\right)$, or an infinite series of derivatives), the equation **cannot** be expressed as a finite-degree polynomial in all differential coefficients, so its degree is **not defined**.

```mermaid
flowchart TD
    A["Given Differential Equation"] --> B["Find highest-order derivative (Order = m)"]
    B --> C{"Are all derivatives free from radicals, negative powers, and fractional powers?"}
    C -- "No" --> D["Algebraically rationalize/clear fractions if possible"]
    D --> E{"Is it now a finite polynomial in ALL derivatives?"}
    C -- "Yes" --> E
    E -- "No (e.g., sin(y'), e^(y'), ln(y'))" --> F["Degree is NOT DEFINED"]
    E -- "Yes" --> G["Degree = Highest power of the m-th order derivative"]
```

### Example 5: Order and Degree of Basic and Non-Polynomial Equations (Easy)

**Idea / Strategy:** First identify the highest-order derivative to get the order. Then check whether the equation is a polynomial in **all** derivatives (including lower-order ones).

Find the order and degree of the following differential equations:
1. $\frac{d^2y}{dx^2} = 3\frac{dy}{dx} + 3$
2. $\frac{d^2y}{dx^2} = \sin\left(\frac{dy}{dx}\right)$
3. $\frac{dy}{dx} = 3x + 5$

**Step-by-step Solution:**
1. **Equation:** $\frac{d^2y}{dx^2} - 3\frac{dy}{dx} - 3 = 0$.
   - The highest-order derivative is $\frac{d^2y}{dx^2}$, so **order = $2$**.
   - Every derivative ($\frac{d^2y}{dx^2}$ and $\frac{dy}{dx}$) appears with positive integer exponent $1$ and is not inside any transcendental function. It is a polynomial in the differential coefficients.
   - The highest exponent of $\frac{d^2y}{dx^2}$ is $1$, so **degree = $1$**.
   - *(Note: If instead a differential equation involves a non-polynomial term in a derivative, such as $3^{\frac{dy}{dx}}$ or $\ln\left(\frac{dy}{dx}\right)$, it is not a polynomial in the differential coefficients and its degree is **not defined**.)*
2. **Equation:** $\frac{d^2y}{dx^2} = \sin\left(\frac{dy}{dx}\right)$.
   - The highest-order derivative is $\frac{d^2y}{dx^2}$, so **order = $2$**.
   - Because $\frac{dy}{dx}$ is inside $\sin(\cdot)$, expanding $\sin\left(\frac{dy}{dx}\right) = \frac{dy}{dx} - \frac{1}{3!}\left(\frac{dy}{dx}\right)^3 + \dots$ yields an infinite series, not a finite polynomial in all differential coefficients.
   - Therefore, the degree is **not defined**.
3. **Equation:** $\frac{dy}{dx} = 3x + 5$.
   - The highest-order derivative is $\frac{dy}{dx}$, so **order = $1$**.
   - It is already a polynomial in $\frac{dy}{dx}$ with exponent $1$, so **degree = $1$**.

### Example 6: Highest Power of a Lower-Order Derivative Trap (Medium)

**Idea / Strategy:** A classic JEE trap is giving a higher exponent to a *lower-order* derivative. Always pick the exponent of the *highest-order* derivative, not the largest exponent in the equation.

The order and degree of the differential equation

$$
\left(\frac{d^2s}{dt^2}\right)^2 + 3\left(\frac{ds}{dt}\right)^3 + 4 = 0
$$

are:
(A) $2, 2$ $\quad$ (B) $2, 3$ $\quad$ (C) $3, 2$ $\quad$ (D) none of these

**Step-by-step Solution:**
1. **Order:** The derivatives present are $\frac{d^2s}{dt^2}$ (order $2$) and $\frac{ds}{dt}$ (order $1$). The highest-order derivative is $\frac{d^2s}{dt^2}$, so **order = $2$**.
2. **Polynomial check:** Both $\frac{d^2s}{dt^2}$ and $\frac{ds}{dt}$ have positive integer exponents ($2$ and $3$), with no radicals, fractions, or transcendental functions wrapping any derivative.
3. **Degree:** By definition, the degree is the highest exponent of the **highest-order** differential coefficient $\frac{d^2s}{dt^2}$, which is $2$ (not $3$, which belongs to the first-order derivative $\frac{ds}{dt}$).
4. Thus, order = $2$ and degree = $2$. The correct option is **(A)**.

### Example 7: Clearing Radicals and Fractional Exponents (JEE Level)

**Idea / Strategy:** When fractional exponents or radicals appear on derivatives, isolate the radical term and raise both sides to an appropriate integer power so that **every** derivative has a positive integer exponent.

Find the order and degree of the differential equation:

$$
\left[1 + \left(\frac{dy}{dx}\right)^2\right]^{3/2} = k \frac{d^2y}{dx^2} \quad (k \neq 0)
$$

**Step-by-step Solution:**
1. **Order:** The highest-order derivative present is $\frac{d^2y}{dx^2}$, so **order = $2$**.
2. **Clear the fractional power:** The left-hand side has exponent $\frac{3}{2}$, which is a fraction. Square both sides to eliminate the denominator $2$:

$$
\left[1 + \left(\frac{dy}{dx}\right)^2\right]^3 = k^2 \left(\frac{d^2y}{dx^2}\right)^2
$$

3. **Check polynomial form:** Expanding the left-hand side gives $1 + 3\left(\frac{dy}{dx}\right)^2 + 3\left(\frac{dy}{dx}\right)^4 + \left(\frac{dy}{dx}\right)^6$. Now all derivatives ($\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$) have positive integer exponents.
4. **Degree:** The highest-order derivative is $\frac{d^2y}{dx^2}$, and its exponent in the rationalized polynomial equation is $2$.
5. Therefore, **order = $2$** and **degree = $2$**.

### Example 8: Trigonometric Function of $x$ vs. Trigonometric Function of $\frac{dy}{dx}$ (JEE Level)

**Idea / Strategy:** Check *what* is inside the trigonometric or exponential function. If only $x$ or $y$ is inside, the equation is still a polynomial in derivatives! If a derivative is inside, the degree is undefined unless the equation can be inverted cleanly into a polynomial in derivatives.

Find the order and degree of:
1. $\frac{d^2y}{dx^2} + \sin x \cdot \left(\frac{dy}{dx}\right)^3 + e^y = 0$
2. $\sin^{-1}\left(\frac{dy}{dx}\right) = x + y$

**Step-by-step Solution:**
1. In $\frac{d^2y}{dx^2} + \sin x \left(\frac{dy}{dx}\right)^3 + e^y = 0$:
   - $\sin x$ and $e^y$ depend only on $x$ and $y$, which are allowed in the coefficients $a_{i,j}$ of the polynomial form.
   - Neither $\frac{d^2y}{dx^2}$ nor $\frac{dy}{dx}$ is inside a transcendental function.
   - Thus, **order = $2$** and **degree = $1$**.
2. In $\sin^{-1}\left(\frac{dy}{dx}\right) = x + y$:
   - Check the domain: $x + y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
   - Taking $\sin$ on both sides eliminates $\sin^{-1}$ around the derivative:

$$
\frac{dy}{dx} = \sin(x + y)
$$

   - Now $\frac{dy}{dx}$ has exponent $1$ and $\sin(x + y)$ involves only $x$ and $y$.
   - Therefore, **order = $1$** and **degree = $1$** (always check whether an inverse function around a derivative can be inverted before concluding "not defined"!).

---

## Quick Formula Summary

| Concept | Definition / Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Ordinary Differential Equation (ODE)** | Relates $x$, $y$, and $\frac{dy}{dx}, \frac{d^2y}{dx^2}, \dots$ | Exactly $1$ independent variable |
| **Partial Differential Equation (PDE)** | Relates $x, y, \dots$, $u$, and $\frac{\partial u}{\partial x}, \frac{\partial u}{\partial y}, \dots$ | $2$ or more independent variables |
| **Order ($m$)** | Order of the highest differential coefficient $\frac{d^m y}{dx^m}$ | Always exists; $m \in \mathbb{N}$ ($m \ge 1$) |
| **General Polynomial Form** | $a_{0,0} + \sum_{i=1}^{n_1} a_{i,1}\left(\frac{d^m y}{dx^m}\right)^i + \dots = 0$ | $a_{i,j}$ in $x, y$ only; $a_{n_1,1} \neq 0$ |
| **Degree ($n_1$)** | Highest exponent of $\frac{d^m y}{dx^m}$ in polynomial form | Exponents of ALL derivatives free of radicals & fractions; $n_1 \in \mathbb{N}$ (may not exist) |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) |
| :--- | :--- |
| **Reading degree before clearing radicals/fractions:** Saying $\sqrt{\frac{d^2y}{dx^2}} = \frac{dy}{dx} + 1$ has degree $\frac{1}{2}$ or is undefined. | Square both sides to get $\frac{d^2y}{dx^2} = \left(\frac{dy}{dx} + 1\right)^2$. Degree is always a positive natural number; here **order = $2$, degree = $1$**. |
| **Picking the largest exponent in the whole equation:** Saying $\left(\frac{d^2s}{dt^2}\right)^2 + 3\left(\frac{ds}{dt}\right)^3 + 4 = 0$ has degree $3$. | Degree is the highest power of the **highest-order** derivative ($\frac{d^2s}{dt^2}$), not the lower-order one ($\frac{ds}{dt}$). Here **degree = $2$**. |
| **Confusing $\sin x$ or $e^y$ with $\sin(y')$ or $e^{y'}$:** Thinking $\frac{d^2y}{dx^2} + \sin x \frac{dy}{dx} = 0$ has undefined degree because of $\sin x$. | Only derivatives inside transcendental functions break polynomial form. Coefficients depending on $x$ or $y$ (like $\sin x$ or $e^y$) are completely valid; here **degree = $1$**. |
| **Ignoring invertible wrappers:** Immediately saying $\ln\left(\frac{dy}{dx}\right) = x$ has undefined degree. | Exponentiating both sides gives $\frac{dy}{dx} = e^x$, which is a polynomial in $\frac{dy}{dx}$ of **order = $1$, degree = $1$**. Always test if the wrapper can be cleanly removed! |

---

## Quick Check (Try It Yourself)

### Question 1
Find the order and degree of the differential equation:

$$
\left(\frac{d^3y}{dx^3}\right)^{2/3} + 4 - 3\frac{d^2y}{dx^2} + 5\frac{dy}{dx} = 0
$$

<details>
<summary>Show Answer & Explanation</summary>

1. **Order:** The highest-order derivative is $\frac{d^3y}{dx^3}$, so **order = $3$**.
2. **Clear fractional exponent:** Isolate the term with the fractional exponent:

$$
\left(\frac{d^3y}{dx^3}\right)^{2/3} = 3\frac{d^2y}{dx^2} - 5\frac{dy}{dx} - 4
$$

Cube both sides to remove the denominator $3$ in the exponent:

$$
\left(\frac{d^3y}{dx^3}\right)^2 = \left(3\frac{d^2y}{dx^2} - 5\frac{dy}{dx} - 4\right)^3
$$

3. **Degree:** Now all derivatives have positive integer exponents. The highest power of $\frac{d^3y}{dx^3}$ is $2$.
4. **Answer:** **Order = $3$, Degree = $2$**.

</details>

### Question 2
Find the order and degree of the differential equation:

$$
\frac{d^2y}{dx^2} + \cos\left(\frac{dy}{dx}\right) + x^2 y = 0
$$

<details>
<summary>Show Answer & Explanation</summary>

1. **Order:** The highest-order derivative is $\frac{d^2y}{dx^2}$, so **order = $2$**.
2. **Degree:** The lower-order derivative $\frac{dy}{dx}$ is inside the cosine function $\cos\left(\frac{dy}{dx}\right)$, and it cannot be algebraically isolated into a finite polynomial in $\frac{d^2y}{dx^2}$ and $\frac{dy}{dx}$.
3. **Answer:** **Order = $2$, Degree = not defined**.

</details>

### Question 3
Find the order and degree of the differential equation:

$$\frac{dy}{dx} + \frac{1}{\frac{dy}{dx}} = x$$

<details>
<summary>Show Answer & Explanation</summary>

1. **Order:** The only derivative present is $\frac{dy}{dx}$, so **order = $1$**.
2. **Clear negative power / fraction in derivative:** Multiply both sides by $\frac{dy}{dx}$ (assuming $\frac{dy}{dx} \neq 0$):

$$\left(\frac{dy}{dx}\right)^2 + 1 = x\frac{dy}{dx} \implies \left(\frac{dy}{dx}\right)^2 - x\frac{dy}{dx} + 1 = 0$$

3. **Degree:** In polynomial form, the highest exponent of $\frac{dy}{dx}$ is $2$.
4. **Answer:** **Order = $1$, Degree = $2$**.

</details>

