## Introduction

Imagine you are tracking a family of curves on a coordinate plane for instance, all circles centered at the origin, or all parabolas with a horizontal axis and a fixed latus rectum. Each individual curve in that family corresponds to a specific choice of one or more parameters (arbitrary constants). **Differential equations** capture the *shared geometric rule* obeyed by the entire family such as how the slope or curvature behaves at every point without referring to the individual parameters at all.

Going in reverse is equally central to physics and engineering: given a rule about rates of change (a differential equation), we want to recover the family of curves (**general solution**) or the single curve passing through a given point (**particular solution**).

**Prerequisites:**
- Basic differentiation rules (product, quotient, and chain rules) and higher-order derivatives $\frac{d^2y}{dx^2}$.
- Basic indefinite integration (such as $\int e^x\,dx$ and $\int (px + q)\,dx$) and properties of logarithms ($\log a - \log b = \log(a/b)$).

---

## Formation of a Differential Equation

Suppose we are given a relation between the independent variable $x$, the dependent variable $y$, and $n$ independent arbitrary constants $c_1, c_2, \dots, c_n$:

$$
f(x, y, c_1, c_2, c_3, \dots, c_n) = 0
$$

To form the differential equation whose solution is this family, we must **eliminate all $n$ arbitrary constants**. Because eliminating $n$ unknowns requires **$n + 1$ equations**, we generate $n$ additional equations by differentiating the original relation $n$ times with respect to the independent variable $x$.

```mermaid
flowchart TD
    A["Start with f(x, y, c1, ..., cn) = 0 (n arbitrary constants)"] --> B["Differentiate n times w.r.t. independent variable x"]
    B --> C["Obtain (n + 1) equations total"]
    C --> D["Eliminate all n arbitrary constants c1, ..., cn"]
    D --> E["Resulting eliminant is the nth-order Differential Equation"]
```

### Step-by-Step Procedure

1. **Count the independent arbitrary constants** ($n$) in the given equation $f(x, y, c_1, \dots, c_n) = 0$. Make sure constants that can be merged into a single constant are not counted twice, and note which symbols are *fixed* constants versus *arbitrary* constants.
2. **Differentiate** the given equation with respect to the independent variable (say $x$) exactly $n$ times. This gives you $n + 1$ equations in total (the original equation plus $n$ derivative equations).
3. **Eliminate** the $n$ arbitrary constants $c_1, c_2, \dots, c_n$ using these $n + 1$ equations. The resulting equation, free of $c_1, \dots, c_n$, is the required differential equation.

### Geometrical Interpretation

- A differential equation represents a **family of curves** all satisfying some common geometric properties. This is the geometrical interpretation of a differential equation.
- Because we differentiate $n$ times to eliminate $n$ independent arbitrary constants, the resulting differential equation must contain a derivative of the **$n$-th order**. Thus:

$$
\text{Order of the Differential Equation} = \text{Number of independent arbitrary constants}
$$

### Example 1: Family of Parabolas with Fixed Latus Rectum (Medium)

Find the differential equation of all parabolas whose axis is parallel to the $x$-axis and having latus rectum $a$.

**Idea / Strategy:** Write the standard equation of a parabola with axis parallel to the $x$-axis and latus rectum $a$. Note that $a$ is a **fixed** constant, while the vertex $(\alpha, \beta)$ gives **two** independent arbitrary constants $\alpha$ and $\beta$. Differentiate twice to eliminate $\alpha$ and $\beta$.

The equation of a parabola whose axis is parallel to the $x$-axis and having latus rectum $a$ is:

$$
(y - \beta)^2 = a(x - \alpha)
$$

Here $\alpha$ and $\beta$ are $2$ independent arbitrary constants, so we differentiate twice with respect to $x$.

Differentiating both sides with respect to $x$:

$$
2(y - \beta)\frac{dy}{dx} = a \quad \dots \text{(1)}
$$

Notice that $\alpha$ is already eliminated. Differentiating equation (1) again with respect to $x$ (using the product rule on the left-hand side):

$$
2(y - \beta)\frac{d^2y}{dx^2} + 2\left(\frac{dy}{dx}\right)^2 = 0 \quad \dots \text{(2)}
$$

From equation (1), assuming $\frac{dy}{dx} \neq 0$, we have:

$$
2(y - \beta) = \frac{a}{\frac{dy}{dx}}
$$

Substituting this into equation (2):

$$
\left(\frac{a}{\frac{dy}{dx}}\right)\frac{d^2y}{dx^2} + 2\left(\frac{dy}{dx}\right)^2 = 0
$$

Multiplying through by $\frac{dy}{dx}$ gives the required second-order differential equation:

$$
a\frac{d^2y}{dx^2} + 2\left(\frac{dy}{dx}\right)^3 = 0
$$

### Example 2: Eliminating a Single Constant from an Implicit Family (JEE Level)

Find the differential equation whose solution represents the family $c(y + c)^2 = x^3$, where $c$ is an arbitrary constant.

**Idea / Strategy:** There is only $1$ arbitrary constant ($c$), so we differentiate **once** with respect to $x$ to get $2$ equations, solve for $c$ in terms of $x$, $y$, and $\frac{dy}{dx}$, and substitute back into the original equation.

We are given:

$$
c(y + c)^2 = x^3 \quad \dots \text{(i)}
$$

Differentiating both sides with respect to $x$:

$$
c \left[2(y + c)\frac{dy}{dx}\right] = 3x^2
$$

From equation (i), for $y + c \neq 0$, we can write $c = \frac{x^3}{(y + c)^2}$. Substituting this expression for $c$ into the differentiated equation:

$$
\frac{2x^3}{(y + c)^2}(y + c)\frac{dy}{dx} = 3x^2
$$

$$
\frac{2x^3}{y + c}\frac{dy}{dx} = 3x^2
$$

Assuming $x \neq 0$, divide both sides by $x^2$:

$$
\frac{2x}{y + c}\frac{dy}{dx} = 3
$$

Rearranging to isolate $y + c$:

$$
y + c = \frac{2x}{3}\frac{dy}{dx}
$$

Therefore, $c$ in terms of $x$, $y$, and $\frac{dy}{dx}$ is:

$$
c = \frac{2x}{3}\frac{dy}{dx} - y
$$

Substituting $c$ and $(y + c)$ back into equation (i):

$$
\left(\frac{2x}{3}\frac{dy}{dx} - y\right)\left(\frac{2x}{3}\frac{dy}{dx}\right)^2 = x^3
$$

This is the required first-order differential equation.

### Example 3: Family of Sinusoidal Curves with Fixed Frequency (Easy)

Find the differential equation whose solution represents the family $y = a\cos(\theta x) + b\sin(\theta x)$, where $\theta$ is a fixed constant and $a, b$ are arbitrary constants.

**Idea / Strategy:** Because $\theta$ is fixed, there are **two** independent arbitrary constants ($a$ and $b$). Differentiate twice with respect to $x$ and use the original equation to eliminate $a$ and $b$ together.

We have:

$$
y = a\cos(\theta x) + b\sin(\theta x) \quad \dots \text{(i)}
$$

Differentiating once with respect to $x$:

$$
\frac{dy}{dx} = -\theta a\sin(\theta x) + \theta b\cos(\theta x)
$$

Differentiating a second time with respect to $x$:

$$
\frac{d^2y}{dx^2} = -\theta^2 a\cos(\theta x) - \theta^2 b\sin(\theta x)
$$

Factor out $-\theta^2$ on the right-hand side:

$$
\frac{d^2y}{dx^2} = -\theta^2 \big(a\cos(\theta x) + b\sin(\theta x)\big)
$$

Using equation (i), replace $a\cos(\theta x) + b\sin(\theta x)$ with $y$:

$$
\frac{d^2y}{dx^2} = -\theta^2 y
$$

This is the required second-order differential equation.

---

## Solution of a Differential Equation

A **solution** of a differential equation is a relation between the variables of the equation **not containing any derivatives**, which satisfies the given differential equation (that is, from which the given differential equation can be derived by differentiation).

![Slope field and three integral curves representing particular solutions of a differential equation](assets/slope-field-integral-curves.webp)
*Figure: Slope field of a first-order differential equation with multiple integral curves each curve corresponds to a particular solution for a different value of the arbitrary constant.*

For simple first-order equations where $\frac{dy}{dx}$ is a function of $x$ alone, we obtain the solution directly by integrating both sides:
- For $\frac{dy}{dx} = e^x$, integrating both sides gives $y = e^x + c$, where $c$ is an arbitrary constant.
- For $\frac{dy}{dx} = px + q$, integrating both sides gives $y = \frac{px^2}{2} + qx + c$, where $c$ is an arbitrary constant.

### General Solution vs. Particular Solution

| Type of Solution | Definition | Number of Arbitrary Constants | Example for $\frac{d^2x}{dt^2} = -4x$ |
| :--- | :--- | :--- | :--- |
| **General Solution** (Integral) | A relation between variables (no derivatives) representing the entire family of curves | Equal to the **order** of the DE | $x = A\cos 2t + B\sin 2t$ ($2$ constants $A, B$ for order $2$) |
| **Particular Solution** (Particular Integral) | Obtained from the general solution by assigning specific values to the arbitrary constants | **$0$** (all arbitrary constants are fixed) | $x = 10\cos 2t + 5\sin 2t$ (setting $A = 10, B = 5$) |

### Equivalent Forms of General Solutions

The general solution of a differential equation is not restricted to a single algebraic appearance it can be written in **different, equivalent forms** by redefining the arbitrary constant.

For example, consider the differential equation:

$$
xy' = y + 2
$$

Separating variables (for $x \neq 0$ and $y + 2 \neq 0$) and integrating gives:

$$
\log x - \log(y + 2) = k \quad \dots \text{(i)}
$$

where $k$ is an arbitrary constant. Using the logarithm quotient rule:

$$
\log\left(\frac{x}{y + 2}\right) = k \implies \frac{x}{y + 2} = e^k = c_1 \quad \dots \text{(ii)}
$$

$$
x = c_1(y + 2) \quad \dots \text{(iii)}
$$

where $c_1 = e^k$ is another arbitrary constant. Dividing by $c_1$ (since $c_1 = e^k \neq 0$), equation (iii) can also be written as:

$$
y + 2 = c_2 x
$$

where $c_2 = \frac{1}{c_1}$ is yet another arbitrary constant. All of these forms (i), (ii), (iii), and $y + 2 = c_2 x$ represent the same general solution (with appropriate domain restrictions such as $x > 0, y + 2 > 0$ in the logarithmic form).

### Unique (Trivial) and No-Solution Cases

While most differential equations encountered in JEE problems have a family of solutions (general solution) or a unique solution under initial conditions, some differential equations have **only a trivial solution** or **no solution at all**:

- **Trivial solution only:** The differential equation $\frac{dy}{dx} + |y| = 0$ has only the trivial solution $y = 0$.
- **No solution:** The differential equation $\frac{dy}{dx} + |y| + c = 0$, where $c > 0$, has no solution.

### Example 4: Verifying General and Particular Solutions (Easy)

Verify that $x = A\cos 2t + B\sin 2t$ is the general solution of $\frac{d^2x}{dt^2} = -4x$, and identify the particular solution when $A = 10$ and $B = 5$.

**Idea / Strategy:** Differentiate the candidate relation twice with respect to $t$, substitute into the differential equation to check that it holds identically, and verify that the number of independent arbitrary constants equals the order of the equation.

Given:

$$
x = A\cos 2t + B\sin 2t
$$

Differentiating with respect to $t$:

$$
\frac{dx}{dt} = -2A\sin 2t + 2B\cos 2t
$$

Differentiating a second time with respect to $t$:

$$
\frac{d^2x}{dt^2} = -4A\cos 2t - 4B\sin 2t = -4(A\cos 2t + B\sin 2t) = -4x
$$

Thus the relation satisfies $\frac{d^2x}{dt^2} = -4x$. Because the differential equation has order $2$ and the relation contains $2$ independent arbitrary constants ($A$ and $B$), $x = A\cos 2t + B\sin 2t$ is the **general solution**.

Assigning the specific values $A = 10$ and $B = 5$ gives a **particular solution**:

$$
x = 10\cos 2t + 5\sin 2t
$$

### Example 5: Recognizing Equivalent Forms of a General Solution (Medium)

Show that $\log x - \log(y + 2) = k$ and $y + 2 = c_2 x$ both satisfy the differential equation $xy' = y + 2$, and relate the constants $k$ and $c_2$.

**Idea / Strategy:** Differentiate both forms with respect to $x$ and verify that each eliminates its constant to yield $xy' = y + 2$. Then use exponential/logarithmic algebra to connect $k$ and $c_2$.

1. Starting from $\log x - \log(y + 2) = k$ (for $x > 0, y + 2 > 0$):
   Differentiating with respect to $x$:

$$
\frac{1}{x} - \frac{1}{y + 2}\frac{dy}{dx} = 0 \implies \frac{1}{y + 2}y' = \frac{1}{x} \implies xy' = y + 2
$$

2. Starting from $y + 2 = c_2 x$ (for $c_2 \neq 0$):
   Differentiating with respect to $x$ gives $y' = c_2$. Substituting $c_2 = \frac{y + 2}{x}$ back in gives:

$$
y' = \frac{y + 2}{x} \implies xy' = y + 2
$$

To connect the constants, rewrite $\log\left(\frac{x}{y + 2}\right) = k$ as $\frac{x}{y + 2} = e^k$. Taking reciprocals gives:

$$
\frac{y + 2}{x} = e^{-k} \implies y + 2 = e^{-k}x
$$

Hence $c_2 = e^{-k} = \frac{1}{c_1}$ where $c_1 = e^k$.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| **Formation of a DE** | Differentiate $f(x, y, c_1, \dots, c_n) = 0$ $n$ times; eliminate $c_1, \dots, c_n$ using $(n+1)$ equations | $c_1, \dots, c_n$ must be independent arbitrary constants |
| **Order from Family** | $\text{Order} = n$ | Equals the number of independent arbitrary constants |
| **Basic Direct Integration** | $\frac{dy}{dx} = e^x \implies y = e^x + c$; $\frac{dy}{dx} = px + q \implies y = \frac{px^2}{2} + qx + c$ | $c$ is an arbitrary constant |
| **General Solution** | Contains $n$ independent arbitrary constants for an $n$-th order DE | Can be written in equivalent forms (e.g., $x = c_1(y+2)$ or $y+2 = c_2x$) |
| **Particular Solution** | Obtained by assigning specific numerical values to all arbitrary constants | Represents a single curve from the family |
| **Trivial / No-Solution Cases** | $\frac{dy}{dx} + |y| = 0 \implies y = 0$ only; $\frac{dy}{dx} + |y| + c = 0$ ($c > 0$) $\implies$ no solution | Check sign and absolute-value constraints before integrating |

---

## Common Mistakes and JEE Traps

1. **Treating a fixed constant as an arbitrary constant:**
   - **Wrong:** In $y = a\cos(\theta x) + b\sin(\theta x)$ where $\theta$ is fixed, counting $a, b, \theta$ as $3$ constants and forming a $3$rd-order DE.
   - **Right:** Only $a$ and $b$ are arbitrary constants; $\theta$ is fixed. Differentiate twice to get the $2$nd-order DE $\frac{d^2y}{dx^2} = -\theta^2 y$.

2. **Stopping before all arbitrary constants are eliminated:**
   - **Wrong:** In $(y - \beta)^2 = a(x - \alpha)$, stopping at $2(y - \beta)\frac{dy}{dx} = a$ (which still contains $\beta$).
   - **Right:** Differentiate a second time and use the first derivative equation to eliminate $\beta$, obtaining $a\frac{d^2y}{dx^2} + 2\left(\frac{dy}{dx}\right)^3 = 0$.

3. **Thinking two algebraically different answers are contradictory:**
   - **Wrong:** Rejecting $y + 2 = c_2 x$ because you derived $\log x - \log(y + 2) = k$.
   - **Right:** Redefining $c_1 = e^k$ and $c_2 = 1/c_1$ converts $\log\left(\frac{x}{y+2}\right) = k$ directly into $y + 2 = c_2 x$. Always check if MCQ options use a renamed constant!

---

## Quick Check (Try It Yourself)

1. How many times must you differentiate $f(x, y, c_1, c_2, c_3) = 0$ to form its differential equation, and what will be the order of the resulting differential equation?

<details>
<summary>Show Answer & Explanation</summary>

You must differentiate **$3$ times** with respect to the independent variable $x$, giving $3 + 1 = 4$ equations in total to eliminate the $3$ independent arbitrary constants $c_1, c_2, c_3$. The resulting differential equation will have **order $3$**.

</details>

2. Form the differential equation for the family of curves $y = px^2 + qx + c$, where $p$ and $q$ are fixed constants and $c$ is an arbitrary constant.

<details>
<summary>Show Answer & Explanation</summary>

Since $p$ and $q$ are fixed constants, there is only **$1$ arbitrary constant** ($c$). Differentiate once with respect to $x$:

$$\frac{dy}{dx} = 2px + q$$

Notice that $c$ is immediately eliminated, so $\frac{dy}{dx} = 2px + q$ is the required first-order differential equation.

</details>

3. Is $x = 10\cos 2t + 5\sin 2t$ a general solution or a particular solution of $\frac{d^2x}{dt^2} = -4x$? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

It is a **particular solution**. The differential equation $\frac{d^2x}{dt^2} = -4x$ has order $2$, so its general solution $x = A\cos 2t + B\sin 2t$ contains $2$ arbitrary constants $A$ and $B$. Setting $A = 10$ and $B = 5$ fixes all arbitrary constants, yielding a particular solution.

</details>

